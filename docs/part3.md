# Part 3: Building the Application

## Step 5: Create the Initial Project { .step }

<div class="sec sec--goal" markdown>

### Goal

Create the basic project structure.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

A clear project structure keeps your files organized and makes it easier for the
AI to edit the correct file. For this beginner project, use plain HTML, CSS, and
JavaScript instead of adding a framework.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

Ask the AI:

This is where the real project begins. The AI will now create the actual project
files, replacing the throwaway "Hello World" page you made in
[Step 2](part1.md#step-2-set-up-your-development-environment).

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

</div>

<div class="sec sec--expected" markdown>

### Expected Result

Your project folder should contain the three required files, and the page should
open in the browser without an error.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If a file is missing, ask the AI to create only that file. Example: "Create
  only `style.css` and do not change the other files."
- If the design does not appear, check that `index.html` contains a link to
  `style.css`.
- If the buttons later do not work, check that `index.html` loads `script.js`
  near the end of the body or uses the `defer` attribute.

</div>

---

## Step 6: Build One Feature at a Time { .step }

<div class="sec sec--goal" markdown>

### Goal

Add features slowly and test each one.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

Building one feature at a time makes errors easier to find. If you build
everything at once, it becomes harder to know what caused a problem.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

Follow the sequence below. Do not move to the next prompt until the current
feature works.

!!! note "Keep your prompt log"
    Each time you send one of these prompts, paste it into the `prompt-log.md` file
    you created during setup, along with a note on what happened. This record makes
    debugging and group work much easier later.

**Feature 1: Add tasks**

!!! quote "Prompt"
    Add an input box and an Add Task button so the user can type a study task and
    add it to a list. Change only the files required for this feature.

![Cursor adding the task input box and Add Task button for Feature 1](images/feature-1.png){ loading=lazy }

**Feature 2: Complete tasks**

!!! quote "Prompt"
    Add a feature that lets the user mark a task as complete. Keep the existing
    add-task feature working.

![Cursor adding a checkbox and completed style for Feature 2](images/feature-2.png){ loading=lazy }

**Feature 3: Delete tasks**

!!! quote "Prompt"
    Add a Delete button for each task. Delete only the selected task. Keep the
    other features unchanged.

![Cursor adding a Delete button to each task for Feature 3](images/feature-3.png){ loading=lazy }

**Feature 4: Save tasks**

!!! quote "Prompt"
    Save the tasks in the browser using localStorage. Load the saved tasks when
    the page opens so they remain after a refresh.

![Cursor adding localStorage saving and loading for Feature 4](images/feature-4.png){ loading=lazy }

</div>

<div class="sec sec--expected" markdown>

### Expected Result

Open the website in your browser after each prompt and check that the new feature
works before moving to the next one. By the end of this step, tasks should be
addable, completable, deletable, and still saved after a refresh.

![The finished Study Task Tracker running in the browser with a completed task, an active task, checkboxes, and Delete buttons](images/step-6-result.png){ loading=lazy }

!!! tip "Opening the website"
    To open the website, find your project folder in your file explorer and
    double-click `index.html`. It opens in your default browser. After you make a
    change, refresh the page (or open `index.html` again) to see the update.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If the AI changes unrelated parts of the project, reject the change and ask it
  to edit only the file or feature you named.
- If the AI forgets earlier requirements, briefly restate the current working
  features and the single new feature you want.
- If a new feature breaks an older feature, return to the last working Git commit
  and try a smaller prompt.

</div>

---

## Step 7: Review AI Changes { .step }

<div class="sec sec--goal" markdown>

### Goal

Understand what the AI changed before accepting it.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

You should not accept code without understanding it. Reviewing changes helps you
learn and prevents hidden mistakes.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

Ask the AI:

!!! quote "Prompt"
    Explain every change you made in simple beginner-friendly language before I
    accept it.

In the chat, each edit appears as a summary line such as `Edited script.js`
followed by how many lines were added and removed. Click that line to open the
detailed changes and see exactly what the AI added or removed.

![The AI response in Cursor showing an "Edited" summary line that you can click to see the detailed changes](images/review-change.png){ loading=lazy }

Look at the changed files and check:

- What was added
- What was removed
- Which files were edited
- Whether the change matches your request

![The expanded diff in Cursor showing the added lines in green and removed lines in red](images/review-changes-2.png){ loading=lazy }

</div>

<div class="sec sec--expected" markdown>

### Expected Result

You should understand the main purpose of the AI-generated code.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If the explanation is too technical, ask the AI to explain it like you are a
  beginner.
- If the AI adds unnecessary features, ask it to simplify the code.

</div>

---

## Step 8: Test Frequently { .step }

<div class="sec sec--goal" markdown>

### Goal

Test your app after every important change.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

Testing helps you catch problems early. It is easier to fix one small issue than
many issues at the end.

</div>

<div class="sec sec--instructions" markdown>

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

!!! tip "How to open the Console"
    - **Chrome / Edge:** press `F12` (or `Ctrl` + `Shift` + `J` on Windows,
      `Cmd` + `Option` + `J` on Mac), then click the **Console** tab.
    - **Firefox:** press `F12` (or `Ctrl` + `Shift` + `K` on Windows,
      `Cmd` + `Option` + `K` on Mac), then click the **Console** tab.
    - **Safari:** first enable the menu in **Safari → Settings → Advanced → Show
      features for web developers**, then press `Cmd` + `Option` + `C`.

    You can also right-click anywhere on the page, choose **Inspect**, and open
    the **Console** tab.

![The running Study Task Tracker with the browser Developer Tools open on the Console tab](images/review-with-console.png){ loading=lazy }

</div>

<div class="sec sec--expected" markdown>

### Expected Result

The newest feature should work correctly, and the previously completed features
should still work.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If the page is blank, check the Console for the first error.
- If tasks do not save, ask the AI to review only the localStorage save and load
  functions.
- If a button does not work, confirm that the JavaScript file is connected and
  that the button ID matches the JavaScript selector.

</div>

---

## Step 9: Save Progress with Git { .step }

<div class="sec sec--goal" markdown>

### Goal

Save your progress after each completed feature.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

Git creates restore points. If something breaks later, you can go back to a
working version.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

First, open the terminal inside Cursor. Open the **Terminal** menu at the top and
choose **New Terminal**, or click the terminal icon in the toolbar. A command line
opens at the bottom of the window, already pointing at your project folder.

![Opening a new terminal in Cursor from the toolbar](images/terminal.png){ loading=lazy }

The first time you use Git in the project folder, run these commands one at a time:

```bash
git init
git status
git add .
git commit -m "Create initial project"
```

`git init` creates the hidden Git repository, `git status` lists the files that
have changed, `git add .` stages them, and `git commit` saves them as a restore
point.

![The terminal in Cursor showing git init, git status, and a successful first commit](images/git-intialization.png){ loading=lazy }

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

</div>

<div class="sec sec--expected" markdown>

### Expected Result

You should have several small Git commits that represent working stages of the
application.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If Git asks for your name and email, follow the displayed instructions to
  configure `git config user.name` and `git config user.email`, then retry the
  commit.
- If you forgot to commit, test the current version and create a commit now.
- If you staged the wrong file, run `git restore --staged <filename>` before
  committing. Ask the AI to explain the command if you are unsure.

</div>
