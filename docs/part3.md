# Part 3: Building the Application

## Step 5: Create the Initial Project { .step }

### Goal

Create the basic project structure.

### Why This Matters

A clear project structure keeps your files organized and makes it easier for the
AI to edit the correct file. For this beginner project, use plain HTML, CSS, and
JavaScript instead of adding a framework.

### Instructions

Ask the AI:

!!! quote "Prompt"
    Create the initial files for a Study Task Tracker using HTML, CSS, and
    JavaScript. Use exactly three files: index.html, style.css, and script.js.
    Add a simple page heading, but do not build the task features yet.

Before accepting the changes, review the files and check that the AI created:

- `index.html`
- `style.css`
- `script.js`

![Example folder structure and review checklist before accepting the initial files](images/initial-files-review.png){ loading=lazy }

Open `index.html` and confirm that it links to `style.css` and `script.js`.
Reject any unrelated framework or extra package unless you asked for it.

![The index.html file opened in Cursor, showing the page heading and the links to style.css and script.js](images/initial-files-opened.png){ loading=lazy }

### Expected Result

Your project folder should contain the three required files, and the page should
open in the browser without an error.

### Troubleshooting

- If a file is missing, ask the AI to create only that file. Example: "Create
  only `style.css` and do not change the other files."
- If the design does not appear, check that `index.html` contains a link to
  `style.css`.
- If the buttons later do not work, check that `index.html` loads `script.js`
  near the end of the body or uses the `defer` attribute.

---

## Step 6: Build One Feature at a Time { .step }

### Goal

Add features slowly and test each one.

### Why This Matters

Building one feature at a time makes errors easier to find. If you build
everything at once, it becomes harder to know what caused a problem.

### Instructions

Follow the sequence below. Do not move to the next prompt until the current
feature works.

**Feature 1: Add tasks**

!!! quote "Prompt"
    Add an input box and an Add Task button so the user can type a study task and
    add it to a list. Change only the files required for this feature.

**Feature 2: Complete tasks**

!!! quote "Prompt"
    Add a feature that lets the user mark a task as complete. Keep the existing
    add-task feature working.

**Feature 3: Delete tasks**

!!! quote "Prompt"
    Add a Delete button for each task. Delete only the selected task. Keep the
    other features unchanged.

**Feature 4: Save tasks**

!!! quote "Prompt"
    Save the tasks in the browser using localStorage. Load the saved tasks when
    the page opens so they remain after a refresh.

![Example project screenshots after each feature is added and tested](images/build-one-feature.png){ loading=lazy }

### Expected Result

Each feature should work before you move to the next one. At the end of this step,
tasks should be addable, completable, deletable, and saved after a refresh.

### Troubleshooting

- If the AI changes unrelated parts of the project, reject the change and ask it
  to edit only the file or feature you named.
- If the AI forgets earlier requirements, briefly restate the current working
  features and the single new feature you want.
- If a new feature breaks an older feature, return to the last working Git commit
  and try a smaller prompt.

---

## Step 7: Review AI Changes { .step }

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

![Example change review showing code before and after an AI edit](images/review-changes.png){ loading=lazy }

### Expected Result

You should understand the main purpose of the AI-generated code.

### Troubleshooting

- If the explanation is too technical, ask the AI to explain it like you are a
  beginner.
- If the AI adds unnecessary features, ask it to simplify the code.

---

## Step 8: Test Frequently { .step }

### Goal

Test your app after every important change.

### Why This Matters

Testing helps you catch problems early. It is easier to fix one small issue than
many issues at the end.

### Instructions

Open your project in the browser and test the newest feature. Then repeat the
main actions:

- Add a task
- Mark a task as complete
- Delete a task
- Refresh the page
- Confirm that saved tasks remain
- Resize the browser to check a smaller screen

When something does not work, open the browser Developer Tools and check the
Console. Copy the complete error message, including the file name and line
number.

![Example of testing the running application and checking the browser Console](images/test-and-console.png){ loading=lazy }

### Expected Result

The newest feature should work correctly, and the previously completed features
should still work.

### Troubleshooting

- If the page is blank, check the Console for the first error.
- If tasks do not save, ask the AI to review only the localStorage save and load
  functions.
- If a button does not work, confirm that the JavaScript file is connected and
  that the button ID matches the JavaScript selector.

---

## Step 9: Save Progress with Git { .step }

### Goal

Save your progress after each completed feature.

### Why This Matters

Git creates restore points. If something breaks later, you can go back to a
working version.

### Instructions

The first time you use Git in the project folder, open the terminal in Cursor and
run these commands one at a time:

```bash
git init
git status
git add .
git commit -m "Create initial project"
```

After each new feature works, repeat the following process:

1. Run `git status` and review the changed files.
2. Run `git add .` to stage the files you intend to save.
3. Run `git status` again and confirm that the correct files are staged.
4. Run `git commit -m "Clear description of the feature"`.
5. Run `git log --oneline` to confirm that the commit appears in the history.

Useful commit messages include:

- Add basic page layout
- Add task input feature
- Add complete task feature
- Add delete task feature
- Add localStorage saving

![Example terminal commands and a successful Git commit](images/git-save.png){ loading=lazy }

### Expected Result

You should have several small Git commits that represent working stages of the
application.

### Troubleshooting

- If Git asks for your name and email, follow the displayed instructions to
  configure `git config user.name` and `git config user.email`, then retry the
  commit.
- If you forgot to commit, test the current version and create a commit now.
- If you staged the wrong file, run `git restore --staged <filename>` before
  committing. Ask the AI to explain the command if you are unsure.
