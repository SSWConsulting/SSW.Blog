---
title: A practical checklist for reviewing AI-generated pull requests
author: Sophie Walker
summary: AI agents write code faster than we can read it. Here is the review routine our teams use to keep quality high without slowing down.
publishedAt: 2026-11-26T09:00:00+11:00
cover:
  src: /samples/ai-pr-checklist.jpg
  alt: A developer reviewing a pull request on two monitors
  caption: Reviewing a pull request in the Sydney office.
---

AI coding agents have changed how fast a pull request can appear. They haven't changed how carefully one needs to be read. Over the last six months our teams have settled on a short routine that keeps reviews quick without letting quality slip.

## Start with the intent, not the diff

Before reading a single line, read the linked issue and the PR description. If the description doesn't explain *why* the change exists, ask for that first. An agent can produce a plausible diff for the wrong problem.

## Check the boundaries

Most AI-generated bugs we've seen live at the edges: input validation, error handling, and the code that talks to other systems. We look at these first:

- What happens with empty, very large, or malformed input?
- Are errors handled, or just logged and swallowed?
- Did the change add a dependency, and do we actually want it?

## Run it

A green CI badge is necessary but not sufficient. Pull the branch, run it, and click through the change the way a user would. It takes five minutes and catches the issues tests don't describe.

## Keep the PR small

If an agent produced 1,500 lines, ask for it to be split. Small PRs get better reviews, whether a person or a model wrote them.

> The goal isn't to distrust the tool. It's to keep the same standard we'd apply to any colleague.

We've turned this into an SSW Rule so everyone can use it on their own projects.
