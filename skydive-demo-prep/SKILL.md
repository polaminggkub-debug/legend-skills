---
name: skydive-demo-prep
description: "Prepare a click-through demo that ChatGPT Skydive (the Mac agent that clicks the screen, also heard as Skydrive or Sky) runs while the owner or a customer watches: a private copy with made-up data, labelled screens side by side, the steps written on the page, and a one-click starter. Use whenever the user wants Skydive or ChatGPT to demo, click through, test or present a program, e.g. \"ให้ skydrive เดโม\", \"ให้ ChatGPT คลิกโชว์\", \"เตรียมเดโมงานทีม\"."
---

# Skydive demo prep

Skydive's usage counts by the minute, so everything slow or unclear is solved before it starts. You only prepare the environment and the steps. Skydive does the clicking and the testing, so do not play the scenes through yourself, and do not fix or change the program: list what you notice for the owner.

## Steps

1. **Choose the story** from the spec's happy path, about 7 scenes: create the new accounts, set up, first sign-in, main work, approval, one refusal, one "this person may not see it", an overview. Give at least one group two approval levels.
2. **Private copy** on the test server: own database, the live version of the code, made-up people for every role. Never the live site or customer data. Leave out only what the audience should see being created.
3. **Stage page** (`example/stage.html`): one page, 1 to 3 screens side by side, each with a coloured header naming the person and role, plus a scene title, one "ถัดไป" button and the steps of that scene. The first page lists every scene with its steps, so the owner can read the whole demo before it starts. Show the owner a picture of it before you finish. Everyone is signed in beforehand (`demo-enter.html`), except where first sign-in is the scene.
4. **Reset** (`example/snap.sh`): save the starting database once, put it back before every run.
5. **Check that it is ready, no more**: every scene opens, each person is signed in, the reset works. Take the exact button labels from the screens and the code.
6. **Write the message for Skydive** (`example/script.txt`), a few lines the owner can read at a glance, then the starter (`example/start.command`): reset, connect, open a clean Chrome, copy the message. Run the starter once on the Mac and look at the window.
7. **Hand over** in a few plain lines: double-click the starter, open Skydive, Cmd+D for typing mode, paste, Enter. Say clearly that Skydive has not run yet.

## Steps on the page, short message to Skydive

The owner must be able to read what will happen. Never hide the steps in a long pasted script: Skydive reads them from the screen, as the owner does.

- Each step on the page: number, person in their colour, one action in the owner's language, the exact button label in bold. At most 6 per scene.
- The message says only: work in this window, do the numbered steps, press "ถัดไป", stop after the last scene; creating accounts, typing the password and approving are allowed; do not explore, reload or sign out; if a step fails twice, say which one and stop.
- Avoid typing Thai, dragging and file pickers: choose from lists, use short Latin usernames.

## Traps already met

- One browser holds one sign-in per address. Give each person their own: `http://<person>.localhost:<port>`.
- An app may switch to developer mode when its API address holds `localhost` or `127.0.0.1`. `http://[::1]:<port>` avoids it.
- Chrome's "save password" and translate pop-ups cover the demo. The starter's own profile turns them off.
- After a database restore, set the running numbers back, or document numbers jump.
- Muted mic and no touching the mouse while it runs: listening uses minutes, and the mouse can pause it.

The example files are from a leave-request demo. Copy them to a new folder, then change people, scenes, ports and `DEMO_PASSWORD`. Remove the private copy when the demo is over.
