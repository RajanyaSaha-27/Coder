<div align="center">

# 🤖 Coder

### *An Autonomous Multi-Agent AI Software Engineering System Built with LangGraph*

**Plan. Architect. Code. Review. Fix. Execute. Test. Publish — Completely Autonomous.**

[![Python](https://img.shields.io/badge/Python-3.12+-3776AB?style=flat-square&logo=python&logoColor=white)](https://python.org/)
[![LangGraph](https://img.shields.io/badge/LangGraph-Multi--Agent-blue?style=flat-square)](https://www.langchain.com/langgraph)
[![LangChain](https://img.shields.io/badge/LangChain-Agent_Framework-00A67E?style=flat-square)](https://www.langchain.com/)
[![Groq](https://img.shields.io/badge/Groq-GPT--OSS--120B-F55036?style=flat-square)](https://groq.com/)
[![Pydantic](https://img.shields.io/badge/Pydantic-Structured_Output-E92063?style=flat-square)](https://docs.pydantic.dev/)
[![License](https://img.shields.io/badge/License-MIT-success?style=flat-square)](LICENSE)

<br>

> *"Great software isn't written by one engineer—it is built through collaboration. Coder brings that collaborative engineering workflow to autonomous AI agents."*

<br>

</div>

---

# 🧠 About the Project

**Coder** is an autonomous **AI Software Engineering System** that transforms a single natural language prompt into a complete software project by orchestrating multiple specialized AI agents.

Unlike traditional AI coding assistants that simply generate code in one response, **Coder simulates an entire professional software engineering team**.

Each agent has a dedicated responsibility—from understanding requirements to planning, architecture design, implementation, code review, debugging, execution, testing, and iterative refinement.

The entire workflow is coordinated using **LangGraph**, allowing every agent to communicate through structured state transitions rather than isolated prompts.

Instead of asking one large language model to perform every task, Coder decomposes software development into independent responsibilities, resulting in a more reliable, scalable, and maintainable autonomous development pipeline.

---

# ✨ Features

### 🤖 Autonomous Multi-Agent Software Engineering

Coder replaces a monolithic AI assistant with a collaborative team of specialized AI agents.

- Planner Agent
- Architect Agent
- Coder Agent
- Reviewer Agent
- Fixer Agent
- Executor Agent
- Tester Agent

---

### 🧠 Structured Planning

Instead of directly generating source code, the Planner Agent first converts user requirements into structured engineering specifications using strongly typed Pydantic models.

---

### 🏗 Intelligent Project Architecture

Automatically determines:

- Project structure
- Required files
- Technology stack
- Feature breakdown
- Implementation order
- Component responsibilities

before any code generation begins.

---

### 💻 Incremental Code Generation

Rather than generating the entire project at once, the Coder Agent builds software incrementally.

Each implementation task is completed independently while maintaining awareness of previously generated files.

---

### 🛠 Real Filesystem Interaction

The AI does not simulate writing code.

It directly interacts with a real project directory using tool calling.

Supported tools include:

- `read_file()`
- `write_file()`
- `list_files()`
- `get_current_directory()`
- `run_cmd()`

---

### 🔍 Autonomous Code Review

Every generated project undergoes an independent review process.

The Reviewer Agent validates:

- Missing features
- Implementation quality
- Maintainability
- Code correctness
- Architectural consistency
- Best practices

---

### 🔧 Self-Healing Development Loop

If issues are detected, the Fixer Agent automatically modifies only the affected files instead of regenerating the entire project.

This significantly reduces unnecessary computation while preserving working functionality.

---

### ⚙ Intelligent Execution

Depending on the detected technology stack, Coder automatically decides how to validate the generated project.

Current support includes:

- Python projects
- React projects
- Static HTML/CSS/JavaScript projects

---

### 🧪 Automated Functional Testing

Generated projects are evaluated against the original user requirements.

Testing considers:

- Feature completeness
- Functional correctness
- Execution results
- Overall implementation quality

instead of merely checking syntax.

---

### 📦 Strongly Typed State Management

Every stage communicates using structured Pydantic schemas instead of free-form text.

This provides:

- Better reliability
- Predictable outputs
- Easier debugging
- Type safety
- Improved agent collaboration

---

### 🔄 LangGraph Workflow Orchestration

The entire software engineering lifecycle is represented as a graph instead of a linear prompt chain.

This enables:

- Conditional routing
- Agent collaboration
- Retry mechanisms
- Self-healing loops
- Future scalability

---

# 🏛 Multi-Agent System Architecture

```text
                           USER PROMPT
                                │
                                ▼
                    ┌─────────────────────┐
                    │   Planner Agent     │
                    └─────────┬───────────┘
                              │
                              ▼
                    ┌─────────────────────┐
                    │  Architect Agent    │
                    └─────────┬───────────┘
                              │
                              ▼
                    ┌─────────────────────┐
                    │    Coder Agent      │
                    └─────────┬───────────┘
                              │
                     Generated Project
                              │
                              ▼
                    ┌─────────────────────┐
                    │  Reviewer Agent     │
                    └───────┬───────┬─────┘
                            │       │
                 Approved   │       │  Issues Found
                            ▼       ▼
                      Executor    Fixer
                           │         │
                           │         │
                           ▼         │
                     Tester Agent ◄──┘
                           │
                    Passed? │
                      Yes   ▼
                           END
```

---

# 🔄 Complete Workflow

```text
Natural Language Prompt
            │
            ▼
Requirement Analysis
            │
            ▼
Project Planning
            │
            ▼
Architecture Design
            │
            ▼
Incremental Code Generation
            │
            ▼
Code Review
      ┌─────┴─────┐
      │           │
Approved       Needs Fix
      │           │
      ▼           ▼
Execution     Automatic Repair
      │           │
      └─────┬─────┘
            ▼
Functional Testing
            │
            ▼
Final Project Delivery
```

---

# 🧩 AI Agent Responsibilities

| Agent | Responsibility |
|--------|----------------|
| 🧠 Planner | Understands user requirements and creates a structured software development plan |
| 🏗 Architect | Converts the plan into an implementation blueprint and file structure |
| 💻 Coder | Implements the project incrementally using filesystem tools |
| 🔍 Reviewer | Performs independent code review and detects implementation issues |
| 🔧 Fixer | Repairs only the affected files while preserving existing functionality |
| ⚙ Executor | Builds or executes the generated project depending on the technology stack |
| 🧪 Tester | Validates the final project against the original user requirements |

---

# ⭐ Core Capabilities

| Capability | Status |
|------------|--------|
| Autonomous Planning | ✅ |
| Multi-Agent Collaboration | ✅ |
| LangGraph Workflow | ✅ |
| Incremental Code Generation | ✅ |
| Structured Pydantic Outputs | ✅ |
| Filesystem Tool Calling | ✅ |
| Automated Code Review | ✅ |
| Autonomous Bug Fixing | ✅ |
| Project Execution | ✅ |
| Functional Testing | ✅ |
| Typed State Management | ✅ |
| Conditional Agent Routing | ✅ |

---

# ⚙️ Tech Stack

## 🧠 AI & Agent Framework

| Technology | Purpose |
|------------|---------|
| LangGraph | Multi-agent workflow orchestration |
| LangChain | Agent creation & tool calling |
| Groq GPT-OSS-120B | Primary reasoning model |
| Pydantic | Structured outputs & state validation |

---

## 🐍 Backend

| Technology | Purpose |
|------------|---------|
| Python | Core programming language |
| pathlib | Secure filesystem operations |
| subprocess | Project execution |
| dotenv | Environment variable management |

---

## 🛠 AI Tooling

| Tool | Purpose |
|------|---------|
| read_file() | Reads project files |
| write_file() | Creates & updates project files |
| list_files() | Lists generated project files |
| get_current_directory() | Returns working directory |
| run_cmd() | Executes generated projects |

---

## 🏗 Development Tools

| Tool | Purpose |
|------|---------|
| VS Code | Development IDE |
| Git | Version Control |
| GitHub | Repository Hosting |
| pip | Package Management |

---

# 🏛 Internal LangGraph Workflow

Unlike traditional chatbots, **Coder** is built as a graph-based autonomous software engineering workflow.

Each node represents an independent AI engineer with a specialized responsibility.

```text
Planner
    │
    ▼
Architect
    │
    ▼
Coder
    │
    ▼
Reviewer
 ┌──┴───────────────┐
 │                  │
 ▼                  ▼
Fixer          Executor
 │                  │
 └──────────────┐   │
                ▼   ▼
               Tester
                  │
             Passed?
          ┌────┴─────┐
          ▼          ▼
         END      Fix Again
```

Unlike linear prompting, LangGraph enables:

- Conditional routing
- Retry mechanisms
- Agent collaboration
- Self-healing execution loops
- Stateful reasoning
- Scalable workflows

---

# 🧠 State Management

All agents communicate through structured state objects instead of plain text.

```text
Plan
   │
   ▼
TaskPlan
   │
   ▼
CoderState
   │
   ├── current_step_idx
   ├── generated_files
   ├── fix_attempts
   └── test_attempts
   │
   ▼
ReviewResult
   │
   ▼
ExecutionResult
   │
   ▼
TestResult
```

Using structured state greatly improves:

- Reliability
- Type safety
- Maintainability
- Predictability
- Debugging

---

# 🔄 Data Flow

```text
          User Prompt
               │
               ▼
       Planner Agent
               │
               ▼
      Structured Plan
               │
               ▼
     Architect Agent
               │
               ▼
     Implementation Plan
               │
               ▼
       Coder Agent
               │
               ▼
Generated Project Files
               │
               ▼
      Reviewer Agent
      ┌────────┴─────────┐
      ▼                  ▼
 Approved           Needs Fix
      │                  │
      ▼                  ▼
 Executor         Fixer Agent
      │                  │
      └──────────┬───────┘
                 ▼
          Tester Agent
                 │
                 ▼
          Final Delivery
```

---

# ⚡ Tool Calling Pipeline

Unlike ordinary code generators, Coder interacts directly with the operating system through AI tools.

```text
                 LLM
                  │
                  ▼
          LangChain Agent
                  │
      ┌───────────┼────────────┐
      ▼           ▼            ▼
 read_file()  write_file()  list_files()
      │
      ▼
generated_project/
      │
      ├── index.html
      ├── style.css
      ├── script.js
      ├── app.py
      └── ...
```

This enables the AI to generate real software projects instead of simply returning text.

---

# 🧩 Project Structure

```text
Coder/
│
├── agent/
│   │
│   ├── graph.py
│   ├── prompts.py
│   ├── states.py
│   ├── tools.py
│   └── __init__.py
│
├── generated_project/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── ...
│
├── .env
├── main.py
├── requirements.txt
├── README.md
└── .gitignore
```

---

# 📂 Generated Project Lifecycle

Every generated project follows the same engineering lifecycle.

```text
User Prompt
      │
      ▼
Project Plan
      │
      ▼
Implementation Tasks
      │
      ▼
Incremental File Generation
      │
      ▼
Filesystem Validation
      │
      ▼
Code Review
      │
      ▼
Automatic Bug Fixing
      │
      ▼
Execution
      │
      ▼
Testing
      │
      ▼
Final Project
```

---

# 📊 Execution Pipeline

```text
Prompt

↓

Planner

↓

Architect

↓

Task Breakdown

↓

Coder

↓

Generated Files

↓

Reviewer

↓

Fix (if required)

↓

Execute

↓

Test

↓

Deliver
```

---

# 🧠 Pydantic Schemas

The entire workflow relies on strongly typed schemas.

```text
Plan
│
├── name
├── description
├── techstack
├── features
└── files

↓

TaskPlan
│
├── implementation_steps
└── plan

↓

CoderState
│
├── task_plan
├── current_step_idx
├── generated_files
├── fix_attempts
└── test_attempts

↓

ReviewResult

↓

ExecutionResult

↓

TestResult
```

Instead of exchanging raw text between agents, each stage passes validated objects, significantly reducing hallucinations and malformed outputs.

---

# 📸 Demo

---

# ⚙️ Installation

## Clone the Repository

```bash
git clone https://github.com/RajanyaSaha-27/Coder.git
```

```bash
cd Coder
```

---

## Create a Virtual Environment

### Windows

```bash
python -m venv .venv
```

Activate it:

```bash
.venv\Scripts\activate
```

---

### Linux / macOS

```bash
python3 -m venv .venv
source .venv/bin/activate
```

---

## Install Dependencies

```bash
pip install -r requirements.txt
```

---

# 🔑 Environment Variables

Create a `.env` file in the project root.

```env
GROQ_API_KEY=your_groq_api_key
```

Example:

```env
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

> **Important:** Never commit your API keys to GitHub.

---

# ▶ Running Coder

Simply execute

```bash
python main.py
```

You will be prompted to enter your software requirements.

Example:

```text
Enter your project prompt:

Build a modern responsive Todo application with HTML, CSS and JavaScript.
```

Coder will automatically:

- Generate a project plan
- Design the architecture
- Create implementation tasks
- Generate source code
- Review the implementation
- Fix detected issues
- Execute the project (when applicable)
- Test the generated software

without requiring any additional prompts.

---

# 🧪 Example Prompts

### 🌐 Frontend

```text
Build a responsive weather dashboard using HTML, CSS and JavaScript.
```

---

### 🐍 Python

```text
Create a command-line password manager in Python.
```

---

### ⚛ React

```text
Build a modern React expense tracker with charts.
```

---

### 🤖 AI

```text
Build a chatbot using Python and OpenAI.
```

---

### 📊 Data Science

```text
Create a house price prediction project using Random Forest.
```

---

# 📈 Sample Execution

```text
USER PROMPT

↓

Planner Agent ✔

↓

Architecture Generated ✔

↓

Task Plan Created ✔

↓

Generating index.html ✔

↓

Generating style.css ✔

↓

Generating script.js ✔

↓

Review Passed ✔

↓

Execution Successful ✔

↓

Testing Passed ✔

↓

Project Delivered ✔
```

---

# 🎯 Current Capabilities

## ✅ Autonomous Planning

Transforms user requirements into structured software plans.

---

## ✅ Multi-Agent Collaboration

Independent AI engineers collaborate using LangGraph.

---

## ✅ Structured Outputs

Every stage communicates using validated Pydantic schemas.

---

## ✅ Incremental Code Generation

Projects are built file-by-file instead of generating everything at once.

---

## ✅ Filesystem Tool Calling

Supports real file creation and modification through AI tools.

---

## ✅ Autonomous Code Review

Independent reviewer validates generated projects.

---

## ✅ Self-Healing Workflow

Detected issues are automatically repaired.

---

## ✅ Project Execution

Supports execution of Python and React projects.

---

## ✅ Functional Testing

Generated software is evaluated against the original user requirements.

---

## ✅ Extensible Architecture

New AI agents can easily be integrated into the LangGraph workflow.

---

# 🚧 Roadmap

Coder is designed as a long-term autonomous software engineering platform.

Upcoming features include:

- 🤖 Multi-LLM Routing (Groq, OpenAI, Gemini, Claude)
- 🧠 Long-Term Memory
- 🧪 Automatic Unit Test Generation
- 🔄 Integration Testing
- 📦 Git Repository Initialization
- 💬 Automatic Commit Messages
- 🌳 Branch Management
- 🐳 Dockerized Execution
- ☁ One-Click Deployment
- 👥 Multi-Agent Discussions
- 🧠 Cost-Aware Model Routing
- 📈 Performance Analytics
- 🔌 Plugin Ecosystem
- 🔒 Secure Sandboxed Code Execution

---

# 🌟 Why Coder?

Unlike conventional AI coding assistants that generate code in a single response, **Coder models the complete software engineering lifecycle.**

It separates responsibilities across specialized AI agents that collaborate just like a real engineering team.

This architecture makes software generation:

- More reliable
- Easier to extend
- Better structured
- More maintainable
- More autonomous

Coder represents a shift from **AI code generation** to **AI software engineering**.

---

# 🤝 Contributing

Contributions are always welcome!

If you'd like to improve Coder:

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a Pull Request.

Whether it's improving prompts, optimizing workflows, adding new agents, or fixing bugs, every contribution is appreciated.

---

# 📜 License

This project is licensed under the **MIT License**.

Feel free to use, modify, and distribute it in accordance with the license.

---

# 👨‍💻 Author

## Rajanya Saha

**B.Tech CSE (AI & ML)**

---

# 🙏 Acknowledgements

This project builds upon ideas and technologies from:

- LangGraph
- LangChain
- Groq
- Pydantic
- Python
- Open Source AI Community

Special thanks to the creators and contributors of these amazing technologies that make autonomous AI systems possible.

---

<div align="center">

# ⭐ If you like this project, don't forget to Star the repository!

### Built with ❤️ using LangGraph, LangChain, Python & Groq

### *"The future of software engineering isn't a single AI writing code—it's intelligent agents collaborating to build, review, test, and improve software autonomously."*

</div>
