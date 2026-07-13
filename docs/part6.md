# Part 6: Deploy Your Website

## Step 16: Prepare for Deployment { .step }

<div class="sec sec--goal" markdown>

### Goal

Check that the project is ready to publish.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

Deployment makes the project public. A final review prevents you from publishing a
broken feature, missing file, or unfinished description.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

Complete this checklist before publishing:

- [ ] The app opens correctly
- [ ] All buttons work
- [ ] Tasks can be added, completed, and deleted
- [ ] Tasks remain after the page is refreshed
- [ ] The design is readable
- [ ] The app works on a mobile-sized screen
- [ ] The code is saved in Git
- [ ] `git status` shows no unexpected changes
- [ ] The repository includes a README that explains the project
- [ ] No passwords, private keys, or personal information are stored in the files

![Example final local review and deployment-readiness checklist](images/deploy-readiness.png){ loading=lazy }

</div>

<div class="sec sec--expected" markdown>

### Expected Result

The project should pass the full testing checklist and be stored in a Git
repository before you publish it.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If something breaks, fix it and rerun the full checklist before deployment.
- If you are unsure whether the project is ready, ask the AI to review the
  checklist only. Do not ask it to make broad changes at the last minute.

</div>

---

## Step 17: Deploy { .step }

<div class="sec sec--goal" markdown>

### Goal

Publish your Study Task Tracker online.

</div>

<div class="sec sec--why" markdown>

### Why This Matters

Deployment lets other people open and use your project. It also gives you a
finished project to share in a portfolio or class assignment.

</div>

<div class="sec sec--instructions" markdown>

### Instructions

=== "Option 1: GitHub Pages"

    Use GitHub Pages when the project uses only HTML, CSS, and JavaScript.
    GitHub Pages publishes your code from a GitHub repository, so put your code on
    GitHub first.

    **Push your code to GitHub**

    1. Create a new repository on [github.com](https://github.com) and name it
       `study-task-tracker`. Do not add a README or any other starter file.
    2. On the new repository page, GitHub shows the commands to connect your local
       project and push it. Run them in the Cursor terminal. They look like this:

    ```bash
    git remote add origin git@github.com:your-username/study-task-tracker.git
    git branch -M main
    git push -u origin main
    ```

    !!! tip "Copy the commands GitHub shows you"
        Use the exact commands on your repository page. GitHub may show an
        `https://github.com/...` link instead of the `git@github.com:...` one
        above — either works, and the `https://` version is usually easier if you
        have not set up SSH keys yet.

    ![Pushing the local project to GitHub from the Cursor terminal](images/push-to-github.png){ loading=lazy }

    **Set up GitHub Pages**

    1. Open the repository **Settings**.
    2. Select **Pages**.
    3. Under **Build and deployment**, choose **Deploy from a branch**.
    4. Select the `main` branch and the root (`/`) folder, then save.
    5. Wait for GitHub to display the public website link.
    6. Open the public link and repeat the main feature tests.

    ![The GitHub Pages settings with "Deploy from a branch" and the main branch selected](images/deploy-from-branch.png){ loading=lazy }

=== "Option 2: Vercel"

    Use [Vercel](https://vercel.com) when you want an alternative deployment
    service or when a later project uses a more advanced setup. Vercel deploys
    from a GitHub repository, so put your code on GitHub first.

    **Push your code to GitHub**

    1. Create a new repository on [github.com](https://github.com) and name it
       `study-task-tracker`. Do not add a README or any other starter file.
    2. On the new repository page, GitHub shows the commands to connect your local
       project and push it. Run them in the Cursor terminal. They look like this:

    ```bash
    git remote add origin git@github.com:your-username/study-task-tracker.git
    git branch -M main
    git push -u origin main
    ```

    !!! tip "Copy the commands GitHub shows you"
        Use the exact commands on your repository page. GitHub may show an
        `https://github.com/...` link instead of the `git@github.com:...` one
        above — either works, and the `https://` version is usually easier if you
        have not set up SSH keys yet.

    ![Pushing the local project to GitHub from the Cursor terminal](images/push-to-github.png){ loading=lazy }

    **Deploy with Vercel**

    1. Go to [vercel.com](https://vercel.com) and sign in with your GitHub
       account.
    2. Select **Add New** and choose **Project**.

        ![The Vercel dashboard with the Add New menu open on the Project option](images/vercel-add-project.png){ loading=lazy }

    3. Import the `study-task-tracker` repository.
    4. Keep the default settings for a plain HTML, CSS, and JavaScript project.
    5. Select **Deploy**.
    6. Open the public website link and repeat the main feature tests.

    ![Simplified Vercel import and deployment screen](images/vercel-deploy.png){ loading=lazy }

</div>

<div class="sec sec--expected" markdown>

### Expected Result

Your Study Task Tracker should be available through a public link, and the public
version should behave the same as the local version.

</div>

<div class="sec sec--troubleshooting" markdown>

### Troubleshooting

- If the page does not load, confirm that the main file is named `index.html` and
  is located in the repository root.
- If the design is missing, confirm that the path to `style.css` matches the file
  name and letter capitalization.
- If the JavaScript does not work, confirm that the path to `script.js` is correct
  and check the browser Console on the public site.
- If GitHub Pages or Vercel shows an old version, confirm that the latest commit
  was pushed and wait a few minutes before refreshing.

</div>
