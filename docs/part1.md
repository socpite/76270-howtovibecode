# Part 1: Before You Start

## Step 1: Choose a Small First Project

### Goal

Choose a simple project that an AI coding assistant can help you build from start
to finish.

### Why This Matters

Beginners often want to start with a big idea, such as a social media app,
chatbot, or online store. These projects are exciting, but they are too complex
for a first project. They usually need accounts, databases, payments, security,
and many connected features.

For this manual, you will build a **Study Task Tracker**. This is a small web app
that helps students add study tasks, mark them as complete, and delete them when
finished. This project is simple, useful, and easy to test.

Starting small helps you learn how to give better prompts, understand
AI-generated code, fix mistakes, and finish something that works.

### Instructions

For example, if you choose the Study Task Tracker as your first project, your app
should allow users to:

- Add a study task
- Mark a task as complete
- Delete a task
- Save tasks in the browser
- View tasks in a simple list

!!! example "Example project description"
    I want to build a Study Task Tracker where students can add study tasks, mark
    them as complete, and delete tasks when they are finished.

### Expected Result

By the end of this step, you should have one clear project idea and one sentence
that explains what your app will do.

### Troubleshooting

- If your idea is too big, remove extra features and keep only the basic task
  list.
- If you do not know what to build, use the Study Task Tracker because it is
  simple and useful for students.

---

## Step 2: Set Up Your Development Environment

### Goal

Install the tools needed to build your project with help from an AI coding
assistant.

### Why This Matters

Before you can build your app, you need the correct tools. These tools will help
you write code, ask AI for help, test your app, and save your work.

### Instructions

#### Install Cursor

Install Cursor from [cursor.com](https://cursor.com). Cursor is a code editor with
AI features built in.

![Cursor download page](images/cursor-download.png){ loading=lazy }

#### Install Git

Install Git from [git-scm.com](https://git-scm.com). Git helps you save versions
of your project.

![Git download page](images/git-download.png){ loading=lazy }

#### Create a GitHub account

Create a GitHub account at [github.com](https://github.com). GitHub lets you store
your project online and publish it later.

#### Install Node.js

Install Node.js from [nodejs.org](https://nodejs.org). Choose the **LTS** version
because it is the safest option for beginners. Then open Cursor and sign in using
your preferred AI provider.

![Node.js download page with the Get Node.js button highlighted](images/node-download.png){ loading=lazy }

#### Verify your installation

Create a new folder called `study-task-tracker`. Open this folder in Cursor and
select it as your workspace.

![Selecting the workspace in Cursor](images/cursor-select-workspace.png){ loading=lazy }

In the chat panel, ask the AI:

!!! quote "Prompt"
    Create a simple HTML page that displays Hello World.

![Typing the Hello World prompt in Cursor with the study-task-tracker workspace selected](images/cursor-hello-world-prompt.png){ loading=lazy }

Cursor creates the `index.html` file and tells you how to open it.

![Cursor's response after creating index.html, showing how to open the page](images/cursor-hello-world-response.png){ loading=lazy }

Follow the AI instructions to see the website. If it does not have any instructions, prompt it to do so:

!!! quote "Prompt"
    How do I see the website

### Expected Result

You should see a webpage that displays **Hello World**.

![Browser showing the Hello World page](images/hello-world-page.png){ loading=lazy }

### Troubleshooting

- If Cursor does not open, restart your computer and try again.
- If Node.js is not found, reinstall Node.js and restart Cursor.
- If the project does not run, ask the AI to explain the error message in simple
  terms.
