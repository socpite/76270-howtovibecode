# Part 4: Debugging

## Step 10: Read Error Messages

### Goal

Understand the problem before asking AI to fix it.

### Why This Matters

Error messages are clues. If you copy the full error, the AI can give a more
accurate solution.

### Instructions

1. Copy the full error message.
2. Copy the related code if needed.
3. Ask the AI to explain the error first.
4. Ask for a small fix.

!!! quote "Prompt"
    Here is the error message. Please explain what it means in simple language
    before fixing it.

### Expected Result

You should understand what caused the error and how to fix it.

### Troubleshooting

- If there are many errors, fix the first one first.
- If the error does not mention your code, ask the AI what file you should check.

---

## Step 11: Write Better Debugging Prompts

### Goal

Ask for help in a clear way when something breaks.

### Why This Matters

A vague prompt gives a vague answer. A clear debugging prompt helps the AI find
the real problem faster.

### Instructions

!!! failure "Bad prompt"
    Fix my app.

!!! success "Good prompt"
    My Study Task Tracker lets me add tasks, but the delete button does not work.
    Here is my HTML and JavaScript. Please explain the problem and fix only the
    delete feature.

A good debugging prompt should include:

- What you expected to happen
- What actually happened
- The error message
- The related code
- The specific feature that is broken

### Expected Result

The AI should give a more focused and useful answer.

### Troubleshooting

- If the AI gives a large rewrite, ask it to make the smallest possible fix.
- If the fix creates a new problem, return to the last working version.

---

## Step 12: Recover When AI Gets Stuck

### Goal

Restart the conversation when the AI becomes confused.

### Why This Matters

Long chats can cause the AI to lose track of the project. Starting fresh can make
the AI more accurate.

### Instructions

Start a new chat and give the AI a short summary. Example:

!!! quote "Prompt"
    I am building a Study Task Tracker using HTML, CSS, and JavaScript. The app
    can add tasks, mark them complete, delete tasks, and save tasks in
    localStorage. The current problem is that completed tasks are not staying
    completed after refreshing the page.

Share only the files related to the problem. If needed, restore a previous Git
commit.

### Expected Result

The AI should understand the project again and give useful help.

### Troubleshooting

- If the AI still gives confusing answers, simplify your question.
- If the app is badly broken, return to the last saved working version.
