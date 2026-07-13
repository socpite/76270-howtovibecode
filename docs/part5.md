# Part 5: Improve the Project

## Step 13: Refactor { .step }

### Goal

Clean up the code without changing how the app works.

### Why This Matters

Refactoring makes the code easier to read, fix, and improve later.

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

### Expected Result

The app should work the same way, but the code should be cleaner.

### Troubleshooting

- If the AI changes the app behavior, ask it to undo that part.
- If the new code is harder to understand, keep the simpler version.

---

## Step 14: Add Tests { .step }

### Goal

Check that the main features work correctly.

### Why This Matters

Testing helps confirm that your app still works after changes.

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

![Example manual testing checklist with expected results and status](images/testing-checklist.png){ loading=lazy }

### Expected Result

You should have a completed checklist showing that all required features work
together.

### Troubleshooting

- If a test fails, reproduce the problem and record the exact steps.
- If you do not understand the failure, ask the AI to explain why the expected
  result and actual result are different.
- After a fix, rerun the failed test and the earlier tests.

---

## Step 15: Improve the User Experience { .step }

### Goal

Make the app easier and nicer to use.

### Why This Matters

A working app is good, but a clear and comfortable app is better. Users should
understand what to do without confusion.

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

![Example mobile layout with readable controls and touch-friendly buttons](images/mobile-ux.png){ loading=lazy }

### Expected Result

The app should be easy to understand, readable at different screen sizes, and
simple to use without instructions.

### Troubleshooting

- If the design becomes too complicated, ask the AI to remove decorative elements
  and keep the layout simple.
- If the app looks bad on mobile, provide the approximate screen width and ask the
  AI to adjust only the responsive CSS.
- If text is difficult to read, improve contrast and font size before adding more
  design effects.
