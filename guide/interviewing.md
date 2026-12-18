# Running the brainstorm

This is the part people enjoy most: shaping an idea by answering questions, with the assistant's pick on each one. Do it well.

## The shape

- **Start with the idea.** If the user only typed `/new-project`, ask for the idea in their own words. Then say it
  back in two or three sentences, so they can correct you before anything else.
- **Ask in rounds of 1 to 4 questions** using a question tool if available, otherwise in chat. A big project usually takes 4 to 8 rounds.
  A small script needs 1 or 2.
- **Deal-breakers first, then big forks, then the feel, then the scope.** Ask about details only if they change what
  gets built:
  1. Anything that could sink the idea: content or data it can't get, a platform that won't allow it, a cost it can't
     carry (see below).
  2. What it is, who it's for, where it runs, and the money model.
  3. The core: what you do in it minute to minute, or the one job it does.
  4. The feel: look, tone, controls, sound.
  5. Scope: what the first version has, what waits, and what's never in.
  6. Details that would block the builder.
- **After every round,** update the draft notes (`drafts/<project-name>.md`): what's decided, what's open, and your
  picks. A long brainstorm can outlast one session. The draft is how the next session carries on.

## Deal-breakers first

Before shaping anything, ask yourself what could make the whole idea impossible, and check it straight away:
- **"Like app X":** is X's value its features (which can be copied) or its content (a licensed library, a catalogue,
  its users and their data, which can't)? Say which, in round 1.
- **Content and data** the project needs but doesn't make: where it comes from, and whether it can be used.
- **The platform:** whether it allows what the idea needs.
- **Cost:** whether it can run without money the user doesn't want to spend.

If you find a deal-breaker, say so in the very next round, in plain words, with the options that are left (often a
smaller version that avoids it). Never keep designing around a must-have you know can't be done.

## Writing each question

- **Make each question stand alone.** The user may see only the question dialog, so name the thing you're asking about.
- **Put your pick first,** marked "(Recommended)". Keep labels short (1 to 5 words). Each description gives the
  trade-off in plain words.
- **Give 2 to 4 options,** each a real choice. The user can always type their own answer.
- **No jargon** unless a few words explain it.
- **Creative choices** (a pitch, a setting, a name, a twist): offer 2 or 3 **concrete** options with a vivid line
  each, not abstract categories. Build on what they pick. Mixing two options is often best.
- **Use `preview`** when they're choosing between layouts or pitches that are easier to see than to describe.

## Listening

- **When the user rejects your framing, use their words.** On a game, "the AI writes, the code keeps score" was
  turned down for "AI everything, with constraints", and the folder was built around that version.
- **Short numbered answers** ("1 - yes 2 - idk yet 3 - no") match your questions in order. Check that you've
  matched them correctly.
- **"idk yet" or "not sure" isn't a blocker.** Make it an open question with your pick, and say when it must be
  decided (a checkpoint in the plan).
- **Strong opinions are design.** Write them down word for word in the draft.

## What not to ask

- **Anything you can find out:** what's installed, what's in an existing folder, what a platform allows, whether a
  name is taken. Check it yourself and say what you found.
- **Anything with an obvious default.** `profile.md` and the user's own rules set many. Decide it and log it.
- **Build details:** code structure, file names, libraries within the stack. That's the builder's job.

## Always settle these (they were missed or changed late before)

- **Who uses it, and on what:** phone, computer or both. If the answer goes against the user's own rules (for
  example "always phone-friendly"), it's an override, so confirm it.
- **Every input:** keyboard, mouse, touch, controller. A game was built keyboard-only and the mouse was asked for
  the same day.
- **Money:** free, paid, open source or personal.
- **Anything that costs money to run or test**, and whose account pays.

## When to stop

Stop asking when every "must settle" item in `question-bank.md` has an answer, or when the user says something like
"you figure out the rest". Then decide everything that's left yourself and list it as "the assistant's picks (the user can
overrule)".
