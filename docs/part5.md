# Part 5: Improve the Project

## Step 13: Refactor { .step }

<div class="sec sec--goal" markdown>

### Goal

Clean up the code without changing how the app works.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

Refactoring makes the code easier to read, fix, and improve later.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

Ask the AI:

!!! quote "Prompt"
    Review my Study Task Tracker code and suggest simple refactoring improvements.
    Do not change the app's behavior.

Possible improvements include:

- Better variable names
- Shorter repeated code
- Clearer function names
- Better file organization

![Example of a small refactor that improves names and readability without changing behavior](images/refactor.png){ loading=lazy }

</div>

<div class="sec sec--expected" markdown>

### Expected Result

The app should work the same way, but the code should be cleaner.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If the AI changes the app behavior, ask it to undo that part.
- If the new code is harder to understand, keep the simpler version.

</div>

---

## Step 14: Test Your App with a Checklist { .step }

<div class="sec sec--goal" markdown>

### Goal

Check that the main features work correctly.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

Testing helps confirm that your app still works after changes.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

Ask the AI:

!!! quote "Prompt"
    Create a beginner-friendly manual testing checklist for my Study Task Tracker.
    Include adding, completing, deleting, saving after refresh, and mobile layout.
    Give each test an expected result.

Your checklist can include:

- Can the user add a task?
- Can the user mark a task as complete?
- Can the user delete a task?
- Are tasks saved after refreshing?
- Does the app work on a phone screen?

Run every test and record **Pass** or **Fix**. When a test fails, fix that one
problem and then repeat the full checklist.

![The AI-generated manual testing checklist for the Study Task Tracker, with steps and expected results](images/test-checklist.png){ loading=lazy }

</div>

<div class="sec sec--expected" markdown>

### Expected Result

You should have a completed checklist showing that all required features work
together.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If a test fails, reproduce the problem and record the exact steps.
- If you do not understand the failure, ask the AI to explain why the expected
  result and actual result are different.
- After a fix, rerun the failed test and the earlier tests.

</div>

---

## Step 15: Improve the User Experience { .step }

<div class="sec sec--goal" markdown>

### Goal

Make the app easier and nicer to use.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

A working app is good, but a clear and comfortable app is better. Users should
understand what to do without confusion.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

Review the app for:

- Clear button labels
- Easy-to-read text
- Consistent spacing
- A mobile-friendly layout
- Visible completed tasks
- Simple colors with good contrast
- A helpful empty message when there are no tasks
- Keyboard focus that is easy to see

Ask the AI:

!!! quote "Prompt"
    Suggest beginner-friendly user experience improvements for my Study Task
    Tracker. Keep the design simple, preserve all working features, and explain
    each improvement before changing the code.

The AI suggests a numbered list of improvements and explains why each one helps:

![The AI suggesting user experience improvements, such as an empty-state message and a task count summary](images/improvement-suggestions.png){ loading=lazy }

Pick the improvements you want and ask the AI to implement only those. For
example, ask it to apply improvements 1, 2, and 3:

![The AI implementing the selected improvements one at a time in Cursor](images/implement-123.png){ loading=lazy }

</div>

<div class="sec sec--expected" markdown>

### Expected Result

The app should be easy to understand, readable at different screen sizes, and
simple to use without instructions.

![The improved Study Task Tracker with a subtitle and a task count summary above the list](images/improvement-result.png){ loading=lazy }

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If the design becomes too complicated, ask the AI to remove decorative elements
  and keep the layout simple.
- If the app looks bad on mobile, provide the approximate screen width and ask the
  AI to adjust only the responsive CSS.
- If text is difficult to read, improve contrast and font size before adding more
  design effects.

</div>
