from dotenv import load_dotenv
from langgraph.graph import *
from langgraph.constants import END
# from langchain_core.messages import SystemMessage, HumanMessage
# from langgraph.prebuilt import create_react_agent
from langchain.agents import create_agent
from langchain_groq.chat_models import ChatGroq
from agent.prompts import *
from agent.tools import *
from agent.states import  *
load_dotenv()

# set_debug(True)
#set_verbose(True)
llm = ChatGroq(model="openai/gpt-oss-120b")

def planner_agent(state: dict) -> dict:
    """Converts user prompt into a structured Plan"""
    user_prompt = state["user_prompt"]
    resp = llm.with_structured_output(Plan).invoke(
        planner_prompt(user_prompt)
    )
    if resp is None:
        raise ValueError("Planner did not return a valid response.")
    return {"plan": resp}

def architect_agent(state: dict) -> dict:
    """"Creates TaskPlan from Plan"""
    plan:Plan = state["plan"]
    resp=llm.with_structured_output(TaskPlan).invoke(
        architect_prompt(plan=plan.model_dump_json())
    )
    if resp is None:
        raise ValueError("Architect did not return a valid response.")
    resp.plan=plan
    # print(resp.model_dump_json())
    return {"task_plan": resp}

def coder_agent(state: dict) -> dict:
    """Langgraph tool-using coder agent"""
    coder_state:CoderState = state.get("coder_state")
    if coder_state is None:
        coder_state= CoderState(task_plan=state["task_plan"],current_step_idx=0)
    steps = coder_state.task_plan.implementation_steps
    if coder_state.current_step_idx >= len(steps):
        return {
        "coder_state": coder_state,
        "status": "DONE"
    }
    current_task= steps[coder_state.current_step_idx]
    existing_content=read_file.invoke({"path": current_task.filepath})
    system_prompt=coder_system_prompt()
    user_prompt=(
        f"Task: {current_task.task_description}\n"
        f"File: {current_task.filepath}\n"
        f"Existing content: \n{existing_content}\n"
        "Use write_file(path,content) to save your changes."
    )
    coder_tools=[read_file,write_file,list_files,get_current_directory]
    react_agent=create_agent(llm,coder_tools)
    for attempt in range(3):
        try:
            result=react_agent.invoke({"messages":     
                                [{"role":"system","content":system_prompt},
                                    {"role":"user","content":user_prompt}]})
            print(result)
            # content = read_file.invoke({"path": current_task.filepath})
            p = PROJECT_ROOT/current_task.filepath
            if p.exists():
                if current_task.filepath not in coder_state.generated_files:
                    coder_state.generated_files.append(current_task.filepath)
            coder_state.current_step_idx+=1
            status = "DONE" if coder_state.current_step_idx >= len(steps) else "CODING"
            return {
    "coder_state": coder_state,
    "status": status
}
        except Exception as e:
            print(f"Coder step failed for {current_task.filepath}: {e}")
    return {"coder_state":coder_state, "status":"FAILED"}

def review_agent(state: dict)-> dict:
    """Code review agent"""
    coder_state: CoderState = state["coder_state"]
    task_plan = coder_state.task_plan
    project_code =""
    for file in coder_state.generated_files:
        content=read_file.invoke({"path":file})
        project_code+= (f"===={file}====\n{content}\n")
    result = llm.with_structured_output(ReviewResult).invoke(
        reviewer_prompt(task_plan, project_code)
    )
    print(result.model_dump_json(indent=2))
    return {"coder_state":coder_state,"review_result": result}

def fixer_agent(state: dict):
    coder_state = state["coder_state"]
    review_result = state["review_result"]
    project_code = ""
    for file in coder_state.generated_files:
        project_code += (
            f"\n===== {file} =====\n"
            + read_file.invoke({"path": file})
        )
    if review_result.approved:
        return {
            "coder_state": coder_state,
            "fix_status": "SKIPPED"
        }
    coder_state.fix_attempts += 1
    fix_tools = [read_file,write_file, list_files,get_current_directory]
    react_agent=create_agent(llm,fix_tools)
    react_agent.invoke({
        "messages" :[{
            "role":"system",
            "content":"You are a software maintenance engineer."
        },
        {
            "role":"user",
            "content": fixer_prompt(coder_state.task_plan, project_code,review_result)
        }
        ]
    })
    print(result)
    return{
        "coder_state": coder_state,
        "fix_status": "DONE"
    }

def executor_agent(state: dict)->dict:
    coder_state = state["coder_state"]
    tech = coder_state.task_plan.plan.techstack.lower()
    if "python" in tech:
        code, out, err = run_cmd.invoke({
            "cmd": "python main.py"
        })
    elif "react" in tech:
        code, out, err = run_cmd.invoke({
            "cmd": "npm install && npm run build"
        })
    elif "html" in tech:
        return {
            "execution_result": ExecutionResult(
                success=True,
                exit_code=0,
                stdout="Static project - execution skipped.",
                stderr=""
            )
        }
    else:
        code, out, err = 1, "", f"Unsupported tech stack: {tech}"
    return {
        "coder_state":coder_state,
        "execution_result": ExecutionResult(
            success=(code == 0),
            exit_code=code,
            stdout=out,
            stderr=err
        )
    }

def tester_agent(state: dict):
    coder_state = state["coder_state"]
    project_code = ""
    for file in coder_state.generated_files:
        project_code += (
            f"\n\n===== {file} =====\n"
            + read_file.invoke({"path": file})
        )
    result = llm.with_structured_output(TestResult).invoke(
        tester_prompt(
            state["user_prompt"],
            coder_state.task_plan,
            project_code,
            state["execution_result"]
        )
    )
    coder_state.test_attempts += 1
    return {
        "coder_state":coder_state,
        "test_result": result
    }

graph=StateGraph(dict)
graph.add_node("planner",planner_agent)
graph.add_node("architect",architect_agent)
graph.add_node("coder",coder_agent)
graph.add_node("reviewer",review_agent)
graph.add_node("fixer",fixer_agent)
graph.add_node("executor", executor_agent)
graph.add_node("tester", tester_agent)
graph.add_conditional_edges(
    "reviewer",
    lambda s: ("executor" if s["review_result"].approved else "fixer" if s["coder_state"].fix_attempts<3 else "executor"),
    {
        "executor": "executor",
        "fixer": "fixer",
    }
)
graph.add_edge("planner","architect")
graph.add_edge("architect","coder")
graph.add_edge("fixer","reviewer")
graph.add_edge("executor", "tester")
graph.add_conditional_edges(
    "coder",
    lambda s: "reviewer" if s.get("status") == "DONE"  else "coder",
    {"reviewer": "reviewer", "coder": "coder"}
)
graph.add_conditional_edges(
    "tester",
    lambda s: (
        "END"
        if s["test_result"].passed
        else "fixer"
        if s["coder_state"].test_attempts < 2
        else "END"
    ),
    {
        "END": END,
        "fixer": "fixer"
    }
)
graph.set_entry_point("planner")
agent=graph.compile()

if __name__=="__main__":
    result = agent.invoke({"user_prompt": "Build a colourful modern todo app in html css and js"},
                          {"recursion_limit": 100})
    print("Final State:", result)
