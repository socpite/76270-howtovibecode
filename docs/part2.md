# Part 2: Planning Your Project

## Step 3: Describe Your Application { .step }

<div class="sec sec--goal" markdown>

### Goal

Write a clear description before asking the AI to create the full project.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

AI gives better results when your instructions are clear. A short project
description helps the AI understand what you want to build.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

Write a simple description that includes:

- Purpose
- Target users
- Main features
- Nice-to-have features

!!! example "Example"
    The purpose of this app is to help students organize their study tasks. The
    target users are students who want a simple way to track homework, revision,
    and assignments. The main features are adding tasks, marking tasks as
    complete, deleting tasks, and saving tasks in the browser. A nice-to-have
    feature is filtering tasks by complete and incomplete.

</div>

<div class="sec sec--expected" markdown>

### Expected Result

You should have one clear paragraph that explains your app.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If your idea is too broad, remove advanced features.
- If you do not know how detailed to be, focus on what the user can do with the
  app.

</div>

---

## Step 4: Ask AI to Create a Development Plan { .step }

<div class="sec sec--goal" markdown>

### Goal

Break the project into small steps.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

AI works better when it builds one part at a time. A development plan helps you
avoid confusion and makes the project easier to test.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

Ask the AI. Include your project idea from Step 1 and the description you wrote
in Step 3 so the AI has the full context:

!!! quote "Prompt"
    I want to build a **Study Task Tracker**. The purpose of this app is to help
    students organize their study tasks. The target users are students who want a
    simple way to track homework, revision, and assignments. The main features are
    adding tasks, marking tasks as complete, deleting tasks, and saving tasks in
    the browser. A nice-to-have feature is filtering tasks by complete and
    incomplete.

    Break this project into the smallest possible development tasks. Make the
    tasks beginner-friendly and list them in the correct order.

The AI should give you a development plan organized into small phases, with each
phase broken into tiny tasks. Your plan will look something like this:

- **Phase 1 — Project setup and static page:** create the folder and files, build
  the HTML structure, add the input form and empty task list, link CSS and
  JavaScript, and add basic styling.
- **Phase 2 — Display tasks:** add one or two sample tasks in HTML and style a
  single task item and the list layout.
- **Phase 3 — Add tasks with JavaScript:** read the input, prevent empty tasks,
  create a task in code, add it to the list, and clear the input.
- **Phase 4 — Mark tasks as complete:** add a checkbox to each task and toggle a
  "completed" style when it is checked.
- **Phase 5 — Delete tasks:** add a delete button and remove the task from the
  page and from your data.
- **Phase 6 — Save tasks in the browser:** store and load the task list with
  localStorage so tasks survive a refresh.
- **Phase 7 — Polish and usability:** add labels, an empty-state message, hover
  styles, and check the mobile layout.
- **Phase 8 — Nice-to-have filter:** add All / Active / Completed filter buttons.
- **Phase 9 — Final testing:** test adding, completing, deleting, persistence, and
  filters.

Your list may have more or fewer phases, and each phase may be split into many
small numbered steps. That level of detail is good — it means you can build and
test one tiny piece at a time.

![Example of an AI-generated development plan organized into phases](images/ai-dev-checklist.png){ loading=lazy }

</div>

<div class="sec sec--expected" markdown>

### Expected Result

You should have a development plan broken into small phases and tiny tasks that
you can build one at a time.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If the AI gives large tasks, ask it to make them smaller.
- If the AI skips an important feature, ask it to add that feature to the plan.

</div>
