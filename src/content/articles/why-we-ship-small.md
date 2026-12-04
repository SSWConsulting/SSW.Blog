---
title: "Why we ship small: the case for daily deploys"
author: Hannah Kim
summary: Smaller releases mean fewer surprises, faster feedback and calmer Fridays. Here is how our teams got there.
publishedAt: 2026-11-03T09:00:00+11:00
cover:
  src: /samples/ship-small.jpg
  alt: Five bars of increasing height, the first in SSW red
---

Big releases feel safe because they are planned. In practice they bundle risk: the more that changes at once, the harder it is to see what broke.

## Small changes are easier to review

A 50-line pull request gets a real review. A 2,000-line one gets a skim and a thumbs-up.

## Small releases are easier to roll back

When a deploy contains one change, rolling back is a decision, not an investigation.

## How we got there

- Feature flags for anything that isn't ready to show users
- A pipeline that deploys to production on every merge to main
- A team agreement that nobody sits on a branch for more than a day

> Shipping daily isn't about speed. It's about making each change small enough to understand.
