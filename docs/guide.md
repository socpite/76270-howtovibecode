# How to Vibe Code Like a Pro

**A Beginner-Friendly Manual for Building Software with AI**

*Prepared by Hussain, Yousef, and Minh*

---

## Introduction

AI is changing the way people build software, but it is not replacing
traditional coding. Tools such as ChatGPT, Claude, Cursor, and GitHub
Copilot allow people to describe what they want in plain English (a *prompt*) and
get working code in return. AI researcher Andrej Karpathy introduced
"vibe coding" in February 2025 to describe this conversational style of
development, where a person prompts, gets an output, and iterates based on how
closely the AI's response matches their target.

Vibe coding can feel magical. A person can begin with a rough idea for an app or
website and produce a working prototype much faster than they could by writing
everything from scratch. For example, someone could type, *"Build a personal
budget tracker that lets me enter income and expenses, shows my remaining
balance, and warns me when spending is too high."* The AI tool could generate the
first version of the app, and the user could then test it and ask it to add
features one at a time.

However, a good prompt does not always lead to a reliable product. AI-generated
code can misunderstand the request when too many features are added at once, or
when the prompt isn't clear. These tools can support rapid prototyping and build
confidence, but the resulting code may still be error-prone, and you might not
receive what you prompted and expected.

So, this manual teaches a more controlled and responsible way to vibe code. We
won't ask AI to create an entire application in one prompt. Instead, you will:

- write a project brief and learn to define a clear goal,
- prompt for a plan instead of demanding a complete app in one message,
- generate one part at a time,
- test each feature,
- debug from evidence,
- save versions with Git, and
- publish and explain the final result.

![The professional vibecoding loop: Define, Plan, Build, Test, Debug, Ship](images/vibecoding-loop.png){ loading=lazy }

!!! tip "TL;DR"
    This guide walks you through building a simple web-based **Study Task Tracker**
    using HTML, CSS, JavaScript, Git, GitHub, and an AI coding assistant — so you
    can understand and put vibecoding into practice while staying in control of
    the project.

## What you will build

!!! info "Project: Study Task Tracker"
    Users can add study tasks, mark them complete, delete them, and save them in
    the browser.

## How the steps are organized

Every step in this manual follows the same pattern. Each section has its own
**color** so you can spot it quickly as you scroll through a step — use the colors
as navigation cues while you work.

<div class="section-legend" markdown>
<p class="goal"><strong>Goal</strong> — what you should achieve in the step</p>
<p class="why"><strong>Why This Matters</strong> — the reason the step is worth doing</p>
<p class="instructions"><strong>Instructions</strong> — what you need to do</p>
<p><strong>Expected Result</strong> — how to know the step worked</p>
<p class="troubleshooting"><strong>Troubleshooting</strong> — common problems and simple fixes</p>
</div>

Ready? Start with [Materials &amp; Setup](materials.md).
