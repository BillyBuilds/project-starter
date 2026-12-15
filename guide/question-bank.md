# Question bank

Pick from these. Never ask them all. Skip anything already answered, anything you can check yourself, and anything
with an obvious default (`profile.md` sets many). Each one is a prompt for you, not wording for the user, so rewrite
it to fit their project.

## Must settle for every project

- **Deal-breakers:** is there anything it needs that it might not be able to get (content, data, permission from a
  platform, money)? Check this first. (`interviewing.md` → Deal-breakers first)
- **If it's "like app X":** is X's value its features or its content? Which of the two does the user really want?
- **What is it,** in one sentence? **Who is it for:** just the user, friends and family, the public, or a client?
- **Where does it run:** desktop app, website, web app with accounts, phone app, Claude artifact, script, server, or bot?
- **Money model:** free, paid, open source, or a personal tool?
- **What does a great first version do,** and what's deliberately left out?
- **What does it remember, and where:** nothing, files on the computer, a database, the user's account? Any personal data?
- **Does it cost anything** to run or test (hosting, API keys, accounts)? Whose account pays?
- **How will the user know it works:** what will they try at each checkpoint?
- **Name:** a working title is fine. (Check it yourself.)

## The feel

- **Look:** the profile's usual look, or a look of its own?
- **Tone:** friendly, serious, playful, creepy? Any words or phrases that must appear?
- **Inputs:** keyboard, mouse, touch, controller? All of them?
- **Screens:** phone, computer (which sizes?), or both?
- **Sound:** none, simple, or important?
- **Accessibility:** text size, less motion or flashing, colours that work for colour-blind people?

## If it uses AI

- What does the AI do, and what must stay in plain code (scores, money, safety)?
- Who pays for the AI: the user's API key (costs money), each person's own Claude plan (a Claude artifact, or a
  custom connector: the app is a remote MCP server Claude uses when they chat), or a local model?
- How fast must replies be? What happens when the AI is slow, wrong or unavailable?
- What must it never say or do?

## By kind of project

**Game**
- Genre, and what makes it its own? (Nothing may be taken from existing games.)
- The core loop: what you do minute to minute. How do you win and lose?
- How long is a session? How do saves, difficulty and restarts work?
- Story? Characters? Endings? (Endings can wait for a checkpoint.)
- Art drawn with code (CSS, SVG, canvas), or image files? Sound made by code?
- Rating and content limits.

**Desktop tool**
- The one job it does: what goes in and what comes out (files, links, folders)?
- Does it wrap a command-line tool? Is there a starting point for that in `profile.md`?
- Installer, updates, where people download it, and credits for the open-source tools it uses.

**Website**
- Which pages? Where do the words and pictures come from? Who updates it? Which domain?

**Web app**
- Accounts? Who signs up? What's in the database? A privacy policy, account deletion, backups.
- The usual stack and hosting from `profile.md` apply unless there's a reason not to.

**Phone app**
- iPhone, Android or both? iPhone builds need a Mac or a cloud build service (such as Expo's EAS). An Apple
  developer account costs money, so ask.

**Script, bot or automation**
- What starts it (a schedule, a command, a message)? Where does it run? What can it touch? Who hears when it fails?

**Claude artifact**
- Which runtime features does it use (the AI, saved data, voice)? What must the person using it approve?
- Private, or shared later? (Sharing is always the user's own step.)

**Existing project**
- What works now? What's broken? What's the goal of the next phase? What must not change?
- Does it update itself or publish anywhere? Who must (and mustn't) get the new version? A self-updater can carry a
  private beta to every existing user, or "update" the beta back to the old version.
- Check yourself, don't ask: which branch has the latest work, which Python or Node really runs it, and that its
  tests pass before you start.
