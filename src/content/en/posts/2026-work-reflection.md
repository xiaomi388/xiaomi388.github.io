+++
title   = "Reflections on Recent Work (2026)"
date    = 2026-12-13T11:40:00
tags    = ["reflection", "ai"]
series  = []
draft   = false
lastmod = 2026-12-13T11:40:00
+++

It has been over a year since I moved to a new team. Software development has changed dramatically over the past twelve months, and I also shifted from a low-level infrastructure team to one of the highest-level, most customer-facing engineering teams in cloud. Looking back at [last year's reflection](/en/posts/2025-work-reflection), several of the views I held then look completely different today.

## Test Infra, Decision Speed, and the New Build vs. Buy

Last year I wrote about how painful tech debt was. A year later, tech debt feels far less prominent. What matters much more now are **test infra** and **how fast we can make decisions**.

Previously, choosing between two product or implementation approaches required heavy upfront debate because engineering time was expensive. With AI compressing implementation cost, the focus has shifted to rapid iteration, standing up a testable environment quickly so AI has a tight, immediate feedback loop that lifts both velocity and system stability. Getting a preview out early also lets us collect real user feedback instead of guessing.

Speed matters more than ever in the AI era. A very real question is staring us in the face. If customers can use AI to quickly build something tailored to their own workflows, why should they migrate to our product? Until a product actually lands in users' hands, it is hard to learn what different customers truly need, which easily turns into a catch-22. Mature platforms naturally have to balance reliability, backward compatibility, and cross-team alignment, so shipping a general-purpose feature takes time. Meanwhile, a single customer with AI only needs to solve their own immediate scenario, can often put together something workable quickly, and sees the cost of maintaining that DIY setup keep falling as models improve.

That said, AI is far from infallible. Code review is still indispensable today, and even with the strongest models available we still run into plenty of AI slop in day-to-day development. Adding repo-level instructions and skills right now feels more like spending our own extra energy patching AI's gaps. Still, as harnesses improve and models keep advancing, I am optimistic that this will steadily get better.

## Managing 50 Concurrent AI Sessions with a Sheet and a Bot

One major advantage of working at Google is that almost every internal system is connected. AI can access most of the relevant context through APIs or CLIs and handle a huge share of engineering work independently.

The real bottleneck is rarely the agent, though. It is **waiting**. Waiting for code approvals, customer replies, stakeholder reviews and sign-offs, or unoptimized legacy test suites that take hours to run. That forces heavy multitasking. It is normal for me to have 40 to 50 sessions open at once, with around 30 of them blocked on a person or a system.

My current setup for managing these **fragmented tasks** looks a bit naive, yet works surprisingly well.

- **A Google Sheet as the task control plane.** Each row represents one session, with columns for a short summary, latest progress (updated by the AI itself), current status (`working` / `needs human`), and an input column where I leave replies or instructions. Built-in filters for whether a row needs human input or is currently active let me scan straight to the handful of items waiting on my call.
- **An always-on IM bot per program as the entry point.** Whenever a new issue or feature request comes up, I start with a quick chat with the corresponding bot. If the task is simple with a short turnaround, the bot handles it on the spot. If it involves a long async wait, I ask it to open a dedicated session row in the Google Sheet to track it.

With fewer than 10 sessions, this flow does not feel much different from using the native Antigravity UI or CLI directly. Once you cross 50 concurrent tasks, most of them blocked and needing only a quick unblock reply (`ok`, `go ahead`, `go with option 1`), the payoff is huge. Flipping through dozens of tabs in a native UI or CLI does not just cost a few clicks; it burns cognitive load every time you reload context dozens of times a day. Switching to a Sheet plus always-on bots cuts that context-switching cost sharply and makes it much easier to view the whole program from a project-management perspective.

There are plenty of dedicated agent management and kanban tools out there now, but for a workflow dominated by cross-system async waits, a filterable Google Sheet hooked up to APIs plus an always-on bot feels lighter and smoother, with almost zero learning curve or maintenance overhead. This also echoes the same build-vs.-buy tension from earlier and below. When I can spend an hour with AI to build a setup that fits my workflow 100%, why would I pay for an external tool that may not even match my specific needs?

## Loosening Boundaries Between Upstream and Downstream Teams

In last year's reflection I had a whole section on syncing regularly with upstream and downstream teams. Looking at it again this year, I find myself asking a more fundamental question. In the AI era, is the traditional upstream/downstream division of labor itself starting to loosen?

Large companies used to split systems across a dozen upstream and downstream teams because human bandwidth and coding speed were limited. Carving out modules kept complexity manageable per team, and spending roughly 70% of your time building and 30% aligning felt natural. Once AI expands an individual engineer's effective radius, implementation cost drops sharply while organizational granularity stays stuck in the old era. The bottleneck flips completely. In day-to-day work, boundaries between adjacent teams keep blurring. Because anyone can easily step a little further into neighboring territory, overlapping work piles up, and engineers end up spending far more energy on cross-team alignment and waiting. The pattern of 30 out of 50 sessions sitting blocked on people is really just the flip side of the same coin.

Shared foundational layers (hardware, core networking, security, and compliance) still need dedicated owners, of course. Move one layer up toward product and customer-facing delivery, however, and complex features may no longer need a relay race across ten teams. Flatter, smaller teams with true end-to-end ownership may be a much better fit.

## From Selling Software to Selling Solutions

From a product angle, one striking trend lately is internal tools springing up everywhere, especially observability tooling and triage agents. For instance, many internal teams have built solid dashboards or triage agents that summarize issue status and offer debugging suggestions. They are genuinely helpful, yet as AI makes it easier and easier to spin up a tool tailored to your own scenario, people naturally start wondering whether it is worth learning and adapting to someone else's generic tool. What we increasingly want is a complete solution that owns and carries the entire lifecycle end-to-end.

Extending that thought to customer-facing products, I think what we sell in the future may shift from software to **solutions**. Instead of offering a general-purpose platform and asking customers to adapt to it, we adapt completely to the customer. They should not have to pay the integration and configuration tax; they just state the outcome they want, and we handle everything needed to deliver it. The rigid abstractions of a traditional generic platform can actually add friction here. We may move toward delivering a **bespoke solution** for each customer while compressing the feedback loop to the extreme, where a customer files a request today and can try it live tomorrow.

This also circles right back to the organizational tension above. When everyone crowds onto the same generic platform shipping incremental features, AI-amplified output easily turns into overlap and internal friction. If the model shifts toward delivering bespoke solutions on top of shared foundations, custom demand expands rapidly and gives all that pent-up engineering capacity somewhere productive to go. Engineers regain real end-to-end ownership and focus back on product delivery, while large engineering organizations get a path to turn AI efficiency gains into sustained business growth without tearing everything down.

## Looking Ahead

Looking back over the past year, the pace of AI progress far exceeded what I expected. A year ago, it was mostly limited to writing snippets of code. Early CLI harnesses were rough, internal systems were disconnected, capacity was flaky, and you had to spend a lot of effort manually building and maintaining skills. Just twelve months later, the surrounding infrastructure has matured rapidly, and AI is capable enough to seek out context on its own and turn hard-won lessons into new skills or memory.

Extrapolating that pace into next year makes me wonder if some of my earlier assumptions are already too conservative. Earlier I mentioned that AI slop and code review are still unavoidable bottlenecks, yet what if AI slop is largely solved next year, or even if it persists, simply stops being something humans need to care about? Code and docs that look verbose or ugly to human eyes may be no obstacle at all to AI, which can still read, maintain, and iterate on them effortlessly. Taking that thought one step further, if engineers eventually no longer need to care about implementation details, and AI can even propose several system architecture options for us to choose from, where does the engineer's value actually sit? If the job reduces to defining problems, drawing boundaries, and listing constraints, why wouldn't a PM or even the customer do that directly?

I do not have an answer yet. My hunch is that boundaries between roles will blur just like boundaries between upstream and downstream teams, though I would not bet on the exact shape it takes. What feels certain is that the coming year will be full of uncertainty and just as exciting. Next year I plan to spend more time thinking through this question and building more end-to-end personal projects to feel firsthand where full ownership begins and ends. Whatever happens to job titles and org charts, I hope I keep a genuine love for coding and engineering, keep learning, and keep enjoying the craft of bringing an idea to life from start to finish.
