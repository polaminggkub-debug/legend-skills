---
name: skydive-demo-prep
description: "Prepare a click-through demo that ChatGPT Skydive (the Mac agent that clicks the screen, also heard as Skydrive or Sky) runs while the owner or a customer watches: a private copy with made-up data, labelled screens side by side, the steps written on the page, and a one-click starter. Use whenever the user wants Skydive or ChatGPT to demo, click through, test or present a program, e.g. \"ให้ skydrive เดโม\", \"ให้ ChatGPT คลิกโชว์\", \"เตรียมเดโมงานทีม\"."
---

# Skydive demo prep

Skydive's usage counts by the minute, so everything slow or unclear is solved before it starts. You only prepare the environment and the steps. Skydive does the clicking and the testing, so do not play the scenes through yourself, and do not fix or change the program: list what you notice for the owner.

## At most 10 scenes

The owner watches with full attention for 10 scenes. After that they no longer know what is happening, so everything later is wasted, however good it is. A demo with 23 scenes was stopped at scene 11.

- **10 is the hard limit, 6 to 8 is the aim.** It holds for one sitting: all pages, starters and continued parts of that sitting count together. Count every scene; the example page refuses to start with more than 10 scenes or 6 steps in a scene, and that check stays. "If time is left", "advanced" and "our own test" scenes count too: they never go into the same demo.
- **One story, the same few people, one new thing per scene.** After each scene the viewer can say in one sentence what happened. If a scene needs explaining, make it simpler or cut it.
- **Choose by one question:** can people start using the program without having seen this? If yes, cut it. Rare cases, settings and variants go first.
- **More to show or to test?** Make a separate demo with its own starter, for another day. The page of the first demo does not mention it.
- **Before building, show the owner the list:** each scene in one line, and under it what you cut. Build after their yes.

## Steps

1. **Choose the story** from the spec's happy path, within the limit above. Pick from: set up or create an account, first sign-in, main work, approval, one refusal, one "this person may not see it", an overview.
2. **Private copy** on the test server: own database, the live version of the code, made-up people for every role. Never the live site or customer data. Leave out only what the audience should see being created.
3. **Stage page** (`example/stage.html` with its scenes in `example/scenes.js`): one page, 1 to 3 screens side by side, each with a coloured header naming the person and role, plus a scene title, one "ถัดไป" button and the steps of that scene. The first page lists every scene with its steps, so the owner can read the whole demo before it starts. Show the owner a picture of it before you finish. Everyone is signed in beforehand (`demo-enter.html`), except where first sign-in is the scene.
4. **Reset** (`example/snap.sh`): save the starting database once, put it back before every run.
5. **Check that it is ready, no more**: 10 scenes or fewer, every scene opens, each person is signed in (except where first sign-in is the scene), the reset works. The red box finds every button (see below). Take the exact button labels from the screens and the code.
6. **Write the message for Skydive** (`example/script.txt`), a few lines the owner can read at a glance, then the starter (`example/start.command`): reset, connect, open a clean Chrome, copy the message. Run the starter once on the Mac and look at the window.
7. **Hand over** in a few plain lines: double-click the starter, open Skydive, Cmd+D for typing mode, paste, Enter. Say clearly that Skydive has not run yet.

## Steps on the page, short message to Skydive

The owner must be able to read what will happen. Never hide the steps in a long pasted script: Skydive reads them from the screen, as the owner does.

- Each step on the page: number, person in their colour, one action in the owner's language, the exact button label in bold. At most 6 per scene, 4 or 5 is better.
- The message says only: work in this window, do the numbered steps by following the red box, say in one line what you are doing, press "ถัดไป", stop after the last scene (say its number); creating accounts, typing the password and approving are allowed; do not explore, reload or sign out; if a step fails twice, say which one and stop.
- Avoid typing Thai, dragging and file pickers: choose from lists, use short Latin usernames.

## Show every press before it happens

Skydive presses faster than people can follow, and its own chat is outside the page. So the page itself shows what is going on, and Skydive only follows it. The people watching must see three things at any moment:

1. **Where the press will be:** a red box around the button or the text box, with a label on it such as "กด สั่งงาน". A green box means "only look here".
2. **What is being done now:** a bar under the steps, "ตอนนี้กำลังทำ · ขั้น 2 จาก 6 · สมชาย: สั่งงานให้ลูกทีมสองคน".
3. **What comes next:** in the same bar, "ต่อไปกด: แยกคนละชุด". The card of the present step is lit, finished ones have a tick.

`example/guide.js` draws the boxes inside each person's screen; `example/stage.html` holds the bar. Per step, write in `example/scenes.js` what is being done and the list of things to press, in order. The page moves on only after the real press, so the box is always one step ahead.

- Tell Skydive in the message: say in one short line per step what you are doing and what you will press, then press only inside the red box, and wait until it moves. If there is no box, follow the words on the card.
- Do not count on Skydive to draw on the screen; the page does it.
- Prove the boxes with `example/guidewalk.mjs`: it presses only what the red box shows, through all scenes. Restore the copy before and after. The walk answers **ยังไม่ได้เห็น** to every slide: it is no judge of them. A label that differs by one letter leaves the viewer without a box.

## Slides that go with the demo

When there are slides, the demo also checks them: is what the slide says true and possible in the program?

- After the last step of a scene the bar shows the slide picture and one sentence, "สไลด์บอกว่า: …", with three buttons: **ตรง**, **ไม่ตรง** (a box opens for what is different) and **ยังไม่ได้เห็น**. "ถัดไป" waits for the answer, and pressing it early leads to the slide questions, never past them. One or two per scene, only what that scene has just shown: if the slide speaks of a status, a green box points at that status, on the job the slide means. Use `is('job name','status')` in `scenes.js`: it takes only the badge in the header of that job and the whole word, so a finished part never passes for the finished job. Try it once on purpose with a wrong status: no box may appear.
- Claims that no scene shows get one extra scene, inside the limit of 10. List the claims nobody presses in `NOT` in `scenes.js`; the result page shows them, and the handover says them too.
- A result that never comes must not stop the demo. After 10 seconds without a box the bar offers **ไม่พบผลนี้ ไปต่อ**: it notes the step and goes on.
- The last scene opens a result page: how many are true, which are not and why, which were not checked, and every step that did not go as written.

## When customers are in the room

The presenter explains with slides and does not press live. Customers press by themselves in groups, from short written exercises. This takes the place of the Skydive message, starter and handover; the private copy stays.

- No "presenter shows" scene: it becomes a slide or an exercise.
- The limit of 10 holds here too. A slide block about one thing is one scene, an exercise is one scene; a block that tells several stories counts as several.
- Slides, sign-in, exercises, questions and spare time together fit the booked time, 60 minutes at most. Plan real spare minutes, and write down which exercise is dropped first and at which minute.
- Beginners finish about 3 exercises in an hour. Extras only when the main part ends early, and still within both limits.

## Traps already met

- The starter puts the data back to the beginning. To stop and continue later, the owner needs a second opener without the reset; say which one is which.
- A sample file button that always gives the same file breaks a "send a new version" scene: the program rightly refuses an identical file. Give a different file on each press.
- A person's screen may stay empty right after a restore. The page opens it again by itself after 12 seconds, and `demo-enter.html` tries the sign-in again.
- Frames on one page share one browser history: "back" or × in one person's screen moves another person's screen. `example/guide.js` gives each frame its own history.
- A tunnel over a shared ssh connection (`ControlMaster`) dies with the shell that opened it, in the middle of the demo. The starter opens its own connection and opens it again after a drop. Drop it once on purpose.
- One browser holds one sign-in per address. Give each person their own: `http://<person>.localhost:<port>`.
- An app may switch to developer mode when its API address holds `localhost` or `127.0.0.1`. `http://[::1]:<port>` avoids it.
- Chrome's "save password" and translate pop-ups cover the demo. The starter's own profile turns them off.
- After a database restore, set the running numbers back, or document numbers jump.
- Muted mic and no touching the mouse while it runs: listening uses minutes, and the mouse can pause it.

The example files belong together and are from a team-task demo with made-up people. Copy them to a new folder on the test server, then change in all of them: the folder `my-demo`, the database stack `mydemo`, the ports 4581 (page) and 63821 (API), `DEMO_PASSWORD`, the people and the scenes. Put one picture per slide named in `scenes.js` in `bin/slides/<slide id>.jpg`; without a picture the page shows only the sentence. `demo-file.js` gives file buttons a drawn sample picture. Remove the private copy when the demo is over.
