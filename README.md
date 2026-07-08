# How to Vibe Code Like a Pro

A beginner-friendly [MkDocs](https://www.mkdocs.org/) manual (Material theme) for
building software with AI — walks through building a **Study Task Tracker** from
idea to a live website.

## Develop locally

```bash
python3 -m venv .venv
./.venv/bin/pip install -r requirements.txt
./.venv/bin/mkdocs serve      # preview at http://127.0.0.1:8000
```

## Build the static site

```bash
./.venv/bin/mkdocs build      # output in ./site
```

## Structure

- `mkdocs.yml` — site config, navigation, and theme
- `docs/` — the manual content (one page per Part) and images
