# Part 4: Debugging

!!! note "You can skip this part if everything is working"
    This part is for when something breaks. If your app is running smoothly and
    every feature works as expected, feel free to skip ahead — come back to these
    steps whenever you hit an error.

## Step 10: Read Error Messages { .step }

<div class="sec sec--goal" markdown>

### Goal

Understand the problem before asking AI to fix it.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

Error messages are clues. If you copy the full error, the AI can give a more
accurate solution.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

1. Reproduce the problem once so you know exactly what action causes it.
2. Copy the first complete error message from the Console or terminal.
3. Copy the related code only when it is needed.
4. Ask the AI to explain the error before asking for a fix.
5. Request the smallest possible change and test it immediately.

For example, at this step my app is not working — I add a task but nothing shows
up. So I check the browser Console (see [Step 8](part3.md#step-8-test-frequently)
for how to open it) and find this error:

![The app not working, with the "renderTask is not defined" error shown in the browser Console](images/bug.png){ loading=lazy }

I copy the full error message and send this prompt to the AI:

!!! quote "Prompt"
    Uncaught ReferenceError: renderTask is not defined
        <anonymous> file:///.../study-task-tracker/script.js:93

    Here is the complete error message and the related code. Explain what the
    error means in simple language, identify the likely cause, and do not change
    the code yet.

The AI explains the error in plain language and points to the likely cause,
without changing the code yet:

![The AI explaining the "renderTask is not defined" error and its likely cause in Cursor](images/bug-explaination.png){ loading=lazy }

</div>

<div class="sec sec--expected" markdown>

### Expected Result

You should understand which file and action caused the error before accepting a
fix.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If there are many errors, start with the first error because later errors may be
  caused by it.
- If the error does not mention your code, ask which file, browser setting, or
  tool you should check.
- If the proposed fix rewrites the project, reject it and request a smaller
  change.

</div>

---

## Step 11: Write Better Debugging Prompts { .step }

<div class="sec sec--goal" markdown>

### Goal

Ask for help in a clear way when something breaks.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

A vague prompt gives a vague answer. A clear debugging prompt helps the AI find
the real problem faster.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

!!! failure "Bad prompt"
    Fix my app.

!!! success "Good prompt"
    My Study Task Tracker lets me add tasks, but the Delete button does not work.
    I expected the selected task to disappear, but nothing happens. The Console
    shows "deleteTask is not defined." Here is my HTML and JavaScript. Please
    explain the cause and fix only the delete feature.

A strong debugging prompt includes:

- What you expected to happen
- What actually happened
- The complete error message
- The related code or file names
- The specific feature that is broken
- A request for the smallest possible fix

</div>

<div class="sec sec--expected" markdown>

### Expected Result

The AI should give a focused explanation and a small change that addresses the
named problem.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If the AI gives a large rewrite, ask it to preserve working features and change
  only the broken function.
- If the fix creates a new problem, return to the last working Git commit and
  provide a more specific prompt.

</div>

---

## Step 12: Recover When AI Gets Stuck { .step }

<div class="sec sec--goal" markdown>

### Goal

Restart the conversation when the AI becomes confused.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

Long chats can cause the AI to lose track of the project. Starting fresh can make
the AI more accurate.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

Start a new chat and provide a short summary of the current project, the working
features, the exact problem, and the files related to that problem. Do not paste
the entire project unless it is necessary.

!!! quote "Prompt"
    I am building a Study Task Tracker using HTML, CSS, and JavaScript. The app
    can add tasks, mark them complete, delete tasks, and save tasks in
    localStorage. The current problem is that completed tasks are not staying
    completed after refreshing the page. Review only index.html and script.js,
    explain the cause, and suggest the smallest fix.

If needed, restore a previous Git commit.

![Example project summary for restarting an AI conversation](images/recover-fresh-chat.png){ loading=lazy }

</div>

<div class="sec sec--expected" markdown>

### Expected Result

The AI should understand the current project state and provide a focused response
without repeating earlier failed approaches.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If the AI still gives confusing answers, simplify your question.
- If the app is badly broken, return to the last saved working version.

</div>
