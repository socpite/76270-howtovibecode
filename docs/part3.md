# Part 3: Building the Application

## Step 5: Create the Initial Project

### Goal

Create the basic project structure.

### Why This Matters

A clear project structure keeps your files organized and makes it easier for the
AI to help you.

### Instructions

Ask the AI:

!!! quote "Prompt"
    Create the initial files for a Study Task Tracker using HTML, CSS, and
    JavaScript. Use three files: index.html, style.css, and script.js.

Before accepting the changes, review the files and check that the AI created:

- `index.html`
- `style.css`
- `script.js`

### Expected Result

Your project folder should contain the basic files needed for the app.

### Troubleshooting

- If a file is missing, ask the AI to create only that file.
- If the app does not open, ask the AI to check the file links.

---

## Step 6: Build One Feature at a Time

### Goal

Add features slowly and test each one.

### Why This Matters

Building one feature at a time makes errors easier to find. If you build
everything at once, it becomes harder to know what caused a problem.

### Instructions

Start with the task input feature. Ask the AI:

!!! quote "Prompt"
    Add an input box and a button so the user can type a study task and add it to
    a list.

After that works, ask:

!!! quote "Prompt"
    Add a feature that lets the user mark a task as complete.

Then ask:

!!! quote "Prompt"
    Add a delete button for each task.

Then ask:

!!! quote "Prompt"
    Save the tasks in the browser using localStorage.

### Expected Result

Each feature should work before you move to the next one.

### Troubleshooting

- If the AI changes unrelated parts of the project, ask it to only edit the needed
  file.
- If the AI forgets earlier requirements, remind it of the project goal and
  current features.

---

## Step 7: Review AI Changes

### Goal

Understand what the AI changed before accepting it.

### Why This Matters

You should not accept code without understanding it. Reviewing changes helps you
learn and prevents hidden mistakes.

### Instructions

Ask the AI:

!!! quote "Prompt"
    Explain every change you made in simple beginner-friendly language before I
    accept it.

Look at the changed files and check:

- What was added
- What was removed
- Which files were edited
- Whether the change matches your request

### Expected Result

You should understand the main purpose of the AI-generated code.

### Troubleshooting

- If the explanation is too technical, ask the AI to explain it like you are a
  beginner.
- If the AI adds unnecessary features, ask it to simplify the code.

---

## Step 8: Test Frequently

### Goal

Test your app after every important change.

### Why This Matters

Testing helps you catch problems early. It is easier to fix one small issue than
many issues at the end.

### Instructions

Open your project in the browser. Test each feature:

- Add a task
- Mark a task as complete
- Delete a task
- Refresh the page
- Check if tasks are still saved

If there is an error, open Developer Tools and check the Console.

### Expected Result

The newest feature should work correctly before you continue.

### Troubleshooting

- If the page is blank, check the Console for errors.
- If tasks do not save, ask the AI to review the localStorage code.
- If a button does not work, check that JavaScript is connected correctly.

---

## Step 9: Save Progress with Git

### Goal

Save your progress after each completed feature.

### Why This Matters

Git creates restore points. If something breaks later, you can go back to a
working version.

### Instructions

After each feature works, save your progress using Git. Example commit messages:

- Add basic page layout
- Add task input feature
- Add complete task feature
- Add delete task feature
- Add local storage saving

### Expected Result

You should have several saved versions of your project.

### Troubleshooting

- If you forgot to commit, commit your current working version now.
- If you committed the wrong files, ask the AI how to check Git status and fix it.
