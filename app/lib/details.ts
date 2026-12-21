// Seed data: the long-form writeups the site launched with, keyed by project id
// (see content.ts). Copied into the database by app/lib/db/setup.ts on first deploy;
// after that the admin panel is the source of truth.
//
// A section's body is a list of blocks: a string is a paragraph, an array of
// strings is a bullet list.

export interface ProjectSection {
  title?: string;
  body: (string | string[])[];
}

import type { ProjectImage } from "./types";

export interface ProjectDetails {
  // Screenshots shown in the right-hand column; the first is the largest
  images?: ProjectImage[];
  sections?: ProjectSection[];
  // Full stack, beyond the skill tags
  tech?: string[];
}

export const projectDetails: Record<string, ProjectDetails> = {
  // BrowserQuiz
  "20": {
    images: [
      { src: "/misc/projects/browserquiz-classroom.webp", alt: "A class taking the AP CSP semester 1 exam on BrowserQuiz" },
      { src: "/misc/projects/browserquiz-check-your-work.webp", alt: "The Check your work screen: every question answered, a few marked for review" },
      { src: "/misc/projects/browserquiz-carpark-question.webp", alt: "A question about car park prices, with code for each choice" },
      { src: "/misc/projects/browserquiz-counter-question.webp", alt: "A question about what a Counter class prints" },
      { src: "/misc/projects/browserquiz-tank-question.webp", alt: "A question about a water tank class, in light mode" },
    ],
    sections: [
      {
        body: [
          "Paper CS exams never felt right to me. You write code by hand, you can't run it, and then someone has to read all of it. So I made BrowserQuiz. You type your code in an actual editor and it grades itself.",
          "My school ran both of its AP CS semester 1 midterms on it in December 2026, CSA and CSP.",
        ],
      },
      {
        title: "What it does",
        body: [
          [
            "10 question types, like multiple choice, short answer, math, graphing, trace tables and code",
            "code questions in Java, Python, JavaScript, TypeScript, C, C++, C#, Go and Rust, graded with hidden tests",
            "a quiz maker built in, and random numbers or question pools so not everyone gets the same quiz",
            "a live page where the teacher can start everyone at once, pause, or give someone extra time",
            "if an answer key was wrong, fix it and everyone gets regraded",
            "corrections after the exam, so students can redo what they missed and earn points back",
          ],
        ],
      },
      {
        title: "Running other people's code",
        body: [
          "This is the scary part. Students send in code and the server has to run it. So the code runs in its own sandbox with no internet, away from the quizzes and the grades.",
          "Each teacher's quizzes and student data are also encrypted with that teacher's own key, so whoever hosts it can't just open the database and read everything.",
        ],
      },
    ],
    tech: ["Node.js", "JavaScript", "Python (code runner)", "SQLite", "Docker", "Monaco Editor", "KaTeX", "MathLive"],
  },

  // BeePEE
  "9": {
    images: [
      { src: "/misc/projects/beepee-items.webp", alt: "A package's items in BeePEE's main window" },
      { src: "/misc/projects/beepee-model-preview.webp", alt: "Previewing an item's model in the built-in 3D viewer" },
      { src: "/misc/projects/beepee-conditions.webp", alt: "The drag-and-drop conditions editor: a switch on cube type changing the instance per case" },
      { src: "/misc/projects/beepee-signage-designer.webp", alt: "The signage designer, layering a scared person over fire" },
      { src: "/misc/projects/beepee-item-info.webp", alt: "Editing an item's info: ID, name, author, icon and description" },
      { src: "/misc/projects/beepee-instances.webp", alt: "An item's VMF instance files" },
      { src: "/misc/projects/beepee-io.webp", alt: "Inputs and outputs, with a warning for unnamed entities in the instance" },
      { src: "/misc/projects/beepee-variables.webp", alt: "An item variable, cube type, used by its conditions" },
      { src: "/misc/projects/beepee-signage.webp", alt: "A package's signage" },
    ],
    sections: [
      {
        body: [
          "Making a BEEmod item by hand means writing config files and building the model yourself. That's a lot of work for one item, so BeePEE does it for you.",
          "It's my second try at this. The first one was BPE, in Python. BeePEE is a full rewrite in Electron and React, with BeePKG's features added in. It's around 60k lines now and on v1.2.",
        ],
      },
      {
        title: "One button to make a model",
        body: [
          "This was the hardest part. You give it a level instance (a VMF), press \"Make Model\", and it:",
          [
            "merges the instances and converts them to OBJ",
            "makes the textures look cartoony with OpenCV, if you want that",
            "converts the textures to VTF, Valve's format",
            "writes a QC file and runs Valve's own compiler (studiomdl) to get an MDL",
            "makes a 3DS collision model to match",
          ],
          "None of it touches your package until you hit save.",
        ],
      },
      {
        title: "The rest of the item",
        body: [
          "Everything else about an item is in the same app: info, inputs and outputs, instances, right-click variables and conditions. Conditions are blocks you drag around, and BeePEE turns them into Valve's config format so you don't have to write it.",
          "It also has an autopacker, which finds the custom models and materials an instance uses and packs them for you. And there's a signage designer that takes SVGs and makes the glow masks on its own.",
        ],
      },
      {
        title: "Getting it to people",
        body: [
          "There's a Windows installer and a Linux AppImage. It updates itself, has a beta channel, and sends crash and bug reports to BeeBOT, which sorts them.",
        ],
      },
    ],
    tech: [
      "Electron",
      "React",
      "Material UI",
      "Three.js (react-three-fiber)",
      "Vite",
      "Node.js",
      "Python (OpenCV, PyAssimp, srctools)",
      "Source SDK studiomdl",
      "Jest",
    ],
  },

  // SmartLung
  "16": {
    images: [
      { src: "/misc/projects/smartlung-device.webp", alt: "The SmartLung device, its touchscreen showing today's training session" },
      { src: "/misc/projects/smartlung-patients.webp", alt: "Clinician dashboard: the patient caseload with adherence and status" },
      { src: "/misc/projects/smartlung-devices.webp", alt: "Clinician dashboard: paired devices by hardware UUID" },
    ],
    sections: [
      {
        body: [
          "SmartLung is for older patients who need to train their breathing muscles. It has three parts: a touchscreen device for the patient, a Go backend, and a dashboard for the clinic.",
          "I made it with a team for WICO 2026, so it's a prototype. The whole thing works, but no real patients are using it.",
        ],
      },
      {
        title: "The device",
        body: [
          "It's an ESP32-S3 with a touchscreen (LVGL). It walks you through a breathing session with a live pressure gauge, then uploads how it went.",
          "Breath pressure comes from an MPX100DP sensor through an ADS1115, and pulse and oxygen come from a MAX30102. It also handles its own WiFi setup and pairing, and it still runs when it's offline.",
        ],
      },
      {
        title: "No faking the data",
        body: [
          "Every device makes its own key the first time it turns on (ECDSA P-256) and signs everything it sends. So you can't make up a reading, and you can't send an old one again. Clinicians just log in, with JWTs and bcrypt passwords behind it.",
        ],
      },
      {
        title: "The backend",
        body: [
          "The API is in Go, and each clinic only sees its own nurses, patients, devices and sessions. The Docker image is only about 8 MB.",
          "SmartLung also estimates MIP, which is how strong a patient's strongest breath is, and flags heart rate and SpO₂.",
        ],
      },
      {
        title: "The dashboard",
        body: [
          "This is the part the clinic sees, made with Next.js and TypeScript. It has the patient list, charts of pressure against the target, who's keeping up with training, a session log, reports, and settings for the devices and their WiFi.",
        ],
      },
    ],
    tech: [
      "C++ / C (ESP32-S3, Arduino)",
      "LVGL 9.2",
      "Arduino_GFX",
      "MPX100DP + ADS1115",
      "MAX30102",
      "Go",
      "Fiber",
      "GORM",
      "SQLite / PostgreSQL",
      "JWT · bcrypt · ECDSA",
      "Next.js 14",
      "React 18",
      "TypeScript",
      "Docker Compose",
      "arduino-cli",
    ],
  },

  // Water Monitor
  "18": {
    sections: [
      {
        body: [
          "This was my capstone project. Ban Nong Kae Prachasarn School is a rural school in Kanchanaburi with about 230 students and staff, and its only water comes from a well. I helped get them a filter that works, moved the pump to solar, and built a sensor that keeps checking the water after.",
        ],
      },
      {
        title: "What was wrong",
        body: [
          "When I visited, one of the faucet pipes had minerals built up on it like rock. The filter was clogged and broken, and students and teachers said the water came out cloudy and smelled. In the dry season the well runs out and they have to buy water from other villagers.",
          "I took a sample to Kasetsart University's lab, and it wasn't good:",
          [
            "Total hardness: 518 mg/L (max 500)",
            "TDS: 786 mg/L (recommended under 600)",
            "Fluoride: 1.0 mg/L, right at the max",
          ],
          "I also read research on village water systems in Thailand, and it's the same story there. Someone installs a filter, nobody maintains it, and it stops working. So a new filter wasn't enough. They needed a way to keep checking the water too.",
        ],
      },
      {
        title: "The fix",
        body: [
          "Sponsors paid for the expensive parts: a 48,000 baht filter, installed by Life Water Purifier, and 43,500 baht of solar panels, installed by BJC volunteers, so the pump runs off the grid. The filter has four stages:",
          [
            "carbon for the smell",
            "anthracite for the cloudiness",
            "a softener for the hardness",
            "reverse osmosis",
          ],
          "To pay for the monitor I ran a fundraiser selling 3D printed toys and meme shirts. It made 19,000 baht. 10,000 went into the monitor, and the other 9,000 became scholarships for 9 students.",
        ],
      },
      {
        title: "The monitor",
        body: [
          "It's an Arduino, coded in C++, that measures pH, TDS and turbidity and sends the readings to the school with a Telegram bot.",
          "Version 1 took 10 Sundays and it failed. It was a 3D printed shell with a probe, sitting in the storage tank. Water got in through the layer lines of the print, and it only measured the tank anyway, not what came out of the tap.",
          "Version 2 took another 15 Sundays. This time the water flows through the sensors the whole time.",
        ],
      },
      {
        title: "Workshops",
        body: [
          "We also taught 30 students how filters work, so they could explain it to their parents. The first workshop flopped. We used the wrong carbon and the water came out murky. We did it again with a clear staircase filter where you can see every stage.",
        ],
      },
      {
        title: "Did it work?",
        body: [
          "The filter did. 230 people have filtered water now and the pump runs on solar. The monitor only kind of did.",
          "Before is the lab report from October 2025, after is what the monitor read in March 2026:",
          [
            "pH: 7.6 → 6.85, within the permissible 6.5–9.2",
            "Turbidity: 0.3 NTU → 0% (the sensor gives a percentage, not NTU)",
            "TDS: the sensor never gave a valid reading",
            "Hardness and fluoride: the monitor doesn't measure them",
          ],
          "In April the pH sensor said 10. That's most likely drift, because pH probes need to be recalibrated regularly.",
        ],
      },
      {
        title: "What I'd do differently",
        body: [
          [
            "recalibrate the sensors on a schedule",
            "get a second lab test, so I can actually say how well the filter works",
            "leave the monitor running on a test rig for a long time before installing it",
          ],
          "I haven't gone back to check on the sensor yet, but I still want to.",
        ],
      },
    ],
    tech: [
      "C++ (Arduino)",
      "pH, TDS and turbidity sensors",
      "Telegram Bot API",
      "3D printing",
    ],
  },

  // BeeBOT
  "11": {
    images: [
      { src: "/misc/projects/beebot-auto-blocked.webp", alt: "A crypto scam image auto-blocked at 100% confidence, with a one-time bypass button" },
      { src: "/misc/projects/beebot-crash-report.webp", alt: "A BeePEE crash report triaged into a forum post: tagged, written up and filed with system info" },
      { src: "/misc/projects/beebot-scam-confirmed.webp", alt: "A scam confirmed by a moderator, with GPT's reasoning attached" },
    ],
    sections: [
      {
        body: [
          "BeeBOT runs the BeemodTools Discord server. It has two main jobs: catching scammers and sorting BeePEE's crash reports. It's about 12k lines of Python and it's running on the server right now.",
        ],
      },
      {
        title: "Catching scams",
        body: [
          "Every message goes through a few checks:",
          [
            "a DistilBERT model I fine-tuned (97.9% accuracy, 0.979 F1)",
            "GPT-4o, for the ones my model isn't sure about",
            "image hashing and OCR, because a lot of scams are screenshots",
            "a spam check that mutes anyone posting the same thing in a bunch of channels",
          ],
          "It doesn't check everyone the same way. Mods get skipped, active long-time members skip the image scan, and people on the watchlist always get checked. Mods can press a button to say if it was right or wrong, and those answers train the next model, along with half of GPT's.",
        ],
      },
      {
        title: "Crash reports",
        body: [
          "When BeePEE crashes, it sends the report to BeeBOT. BeeBOT throws out the junk, then checks if someone already reported the same bug. If they did, it goes in the same thread.",
          "If it's a new one, an AI agent opens the user's .bpee package and reads through the files to find what probably broke. Then it makes a forum thread with the app version on it, and mods close it with /resolve when it's fixed.",
        ],
      },
      {
        title: "The normal bot stuff",
        body: [
          "It also does timed mutes and bans (they survive restarts), purge, softban and logging. It uses SQLite on my computer and Postgres on Railway.",
        ],
      },
    ],
    tech: [
      "Python",
      "nextcord",
      "PyTorch",
      "Hugging Face Transformers (DistilBERT)",
      "OpenAI API (GPT-4o, tool calling)",
      "EasyOCR",
      "imagehash",
      "aiohttp",
      "PostgreSQL / SQLite",
      "Railway",
    ],
  },

  // AlgebraLoop
  "12": {
    images: [
      { src: "/misc/projects/algebraloop-calculator.webp", alt: "A trapezoid area problem with the built-in calculator open beside it" },
      { src: "/misc/projects/algebraloop-graphing.webp", alt: "The calculator's Graph screen plotting an exponential function" },
      { src: "/misc/projects/algebraloop-graph.webp", alt: "Reading a system of equations' solution off a generated graph" },
      { src: "/misc/projects/algebraloop-limit.webp", alt: "A limit problem rendered with KaTeX, with the answer toolbar" },
      { src: "/misc/projects/algebraloop-courses.webp", alt: "The Algebra 2 course: 14 units plus mixed loop practice" },
    ],
    sections: [
      {
        body: [
          "AlgebraLoop started because my friends and I wanted somewhere to put free browser games, like my [tower defense](/projects/tower-defense). The math part is real though.",
          "It has 9 courses, from Algebra 1 to AP Calc and Linear Algebra, with about 100 units. There's no fixed list of questions. Every unit has templates that get filled in with random numbers, so you don't run out.",
        ],
      },
      {
        title: "Making sure the questions aren't dumb",
        body: [
          "When a program writes the questions, some of them come out broken. So the tests make thousands of problems, across every unit and difficulty, and check that:",
          [
            "the grader accepts the problem's own answer",
            "nothing looks off, like 1x or x^{1}",
            "no question is secretly free, like one where the answer is always 5",
          ],
          "The first check isn't enough on its own. A problem can grade fine and still be a bad problem.",
        ],
      },
      {
        title: "Grading",
        body: [
          "It checks your answer by plugging in ten different numbers. So 2x+3 and 3+2x are both right, and so are 1/2 and 0.5. It can grade numbers, expressions, equations, coordinates, select-all, and proofs where you pick the reason for each step.",
        ],
      },
      {
        title: "Difficulty",
        body: [
          "Harder means more steps, not bigger numbers. The multistep problems unlock when your mastery in that unit goes over 40.",
          "If you saved a session, you always get the exact same questions back, even if the templates changed after. There's a test for that too.",
        ],
      },
      {
        title: "The calculator",
        body: [
          "It has its own calculator with two screens:",
          [
            "Calculate: stats distributions (normalcdf, invT, binompdf…) and matrices (rref, det, inverse)",
            "Graph: the cursor snaps to zeros, turning points and intersections, and you can trace with the keyboard",
          ],
        ],
      },
    ],
    tech: ["Next.js", "React", "TypeScript", "KaTeX", "MathLive", "math.js"],
  },

  // Traffic Sim
  "19": {
    images: [
      { src: "/misc/projects/trafficsim-menu.webp", alt: "The main menu over a live city, with cars queued at two traffic lights" },
      { src: "/misc/projects/trafficsim-town.webp", alt: "Commuters driving between homes and an office, shop and factory" },
      { src: "/misc/projects/trafficsim-night.webp", alt: "The same town at night, with lit windows and headlights" },
    ],
    sections: [
      {
        body: [
          "This was for a capstone project to teach people about induced demand. That's when you add more roads to fix the traffic, more people start driving, and you end up with traffic again.",
          "You draw 2-lane and 4-lane roads, place homes, offices, shops and factories, and then everyone has to get to work. You have to keep them moving without going bankrupt.",
          "The cars try to drive like real ones:",
          [
            "they keep a gap, ease into braking, slow down for bends, and pull away one by one when a queue clears",
            "they give way properly: the main road goes first, then whoever's on the right, turning cars wait, and nobody blocks the box",
            "smart traffic lights skip a direction if no one's there",
            "you can drive on the left or the right, and every rule flips with it",
            "it goes from day to night by itself, with headlights and lit windows",
          ],
        ],
      },
      {
        title: "Scripts make the menus",
        body: [
          "The HUD and the main menu are made by editor scripts from a design mockup. The city behind the menu is built from the same layout that its traffic drives on.",
          "To test the driving, there are stress tests that build awkward junctions and count the crashes and stuck cars over a few in-game days.",
        ],
      },
    ],
    tech: ["C#", "Unity 6 (URP, 2D)", "Unity Input System", "TextMesh Pro", "WebGL"],
  },

  // Railway Signalling Sim
  "13": {
    images: [
      { src: "/misc/projects/signalling-desk.webp", alt: "The Chattanooga desk mid-shift, with routes set and the timetable alongside" },
      { src: "/games/signalling/guide/network-map.jpg", alt: "Network map of the fictional Chattanooga railway" },
      { src: "/misc/projects/signalling-shift.webp", alt: "Picking a desk and conditions for a new shift" },
    ],
    sections: [
      {
        body: [
          "Most train games let you drive the train. In this one you're the signaller, so you decide who goes where and who has to wait.",
          "You sit at a control desk for a made-up railway around Chattanooga. It has 8 zones, with a main line, a branch, a 125 mph high-speed line and an airport branch on a flyover.",
        ],
      },
      {
        title: "The interlocking is real",
        body: [
          "You click signals to set a route, and the interlocking decides if you're allowed to:",
          [
            "a route locks all the track and points it uses, and lets go of them bit by bit as the train clears",
            "signals show proper 4-aspect indications",
            "if you cancel a route too late, it stays locked for two minutes, like the real thing",
          ],
          "You can see each train's headcode move along the map. The zones you're not running set their own routes. They take trains in timetable order and hold one back if another is about to cross it, so it can't deadlock.",
        ],
      },
      {
        title: "Things go wrong",
        body: [
          "Every shift comes from a seed, so the same number always gives you the same shift. The harder ones add track circuit failures, stuck points, broken-down trains, trains missing their description, leaves on the line, and engineering work the timetable didn't plan for.",
          "You have to phone faults in, and you lose points if you call about nothing. Your score is based on punctuality like on a real railway: within 5 minutes counts as on time, and some trains matter more than others.",
        ],
      },
      {
        title: "Yes, there's a rule book",
        body: [
          "It's called SO/01 and it's 20 pages. It's written like a real railway operating manual, with 9 sections, the keys and a glossary. You can open it right on the desk or save the PDF. There's a training desk too if you don't want to read 20 pages.",
          "Tests keep the rule book right:",
          [
            "one fails if the PDF doesn't match the version in the game",
            "one fails if the keys in Appendix A aren't the game's actual keys",
          ],
        ],
      },
    ],
    tech: ["JavaScript (ES modules, no framework)", "SVG", "Web Audio API", "Playwright", "localStorage"],
  },

  // Tower Defense
  "14": {
    images: [
      { src: "/misc/projects/td-wave.webp", alt: "Wave 1 under way on the spiral route" },
      { src: "/misc/projects/td-towers.webp", alt: "Choosing the ten towers to bring into a run" },
      { src: "/misc/projects/td-routes.webp", alt: "The route chooser, with board stats and difficulty" },
    ],
    sections: [
      {
        body: [
          "I made this one for [AlgebraLoop](/projects/algebraloop), but you can play it right here too.",
          "It's made with Three.js and no framework, and every sound is made live by code instead of audio files. It has:",
          [
            "20 towers, each with two upgrade paths of four tiers",
            "28 enemy types and 11 random mutations",
            "20 maps and a 50-wave campaign",
            "bosses that split when they die (a Broodmother turns into 3 hydras, then 6 blocks), shields, resistances, and hidden enemies most towers can't see",
          ],
        ],
      },
      {
        title: "Hard mode is actually different",
        body: [
          "The four difficulties don't just give enemies more health. The top one is called Ruin, and it takes things away from you instead: board space, sight and choices.",
          "I balanced it with measured win rates instead of guessing. If you beat a route, you unlock sandbox mode on it.",
        ],
      },
    ],
    tech: ["JavaScript (ES modules, no framework)", "Three.js", "Web Audio API", "localStorage"],
  },

  // Bank App
  "10": {
    sections: [
      {
        body: [
          "It's about 2k lines, with Next.js 16, React 19 and Tailwind in front and a Go Fiber API behind it. You can sign up, check your balance, deposit, withdraw, send money to someone by username, and search your history. The Cards, Payments and Settings screens are just for show.",
        ],
      },
      {
        title: "Logging in",
        body: [
          "You get a short-lived JWT and a refresh token. When the short one runs out, the app gets a new one without you noticing. If a few requests fail at the same time, they wait in line for the one new token instead of all asking for their own.",
        ],
      },
      {
        title: "Deploying it",
        body: [
          "Every push to main runs GitHub Actions, which builds a Docker image (not running as root) and sends it to a VPS over SSH.",
        ],
      },
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Go Fiber", "JWT", "Docker", "GitHub Actions"],
  },

  // BPE
  "1": { images: [{ src: "/misc/projects/bpe.webp", alt: "BPE's item select window, item commands and signage picker" }] },

  // TR
  "2": { images: [{ src: "/misc/projects/tr.webp", alt: "TestRunner grading four student scripts" }] },

  // SCR ATO
  "4": { images: [{ src: "/misc/projects/scr-ato.webp", alt: "A train in Stepford County Railway" }] },

  // Graph IMG
  "5": { images: [{ src: "/misc/projects/graph-img.webp", alt: "A Graph IMG source file drawing waves, an island and a palm tree with inequalities" }] },

  // Website
  "6": {
    images: [
      { src: "/misc/projects/website-home.webp", alt: "This site's home page" },
      { src: "/misc/projects/website-projects.webp", alt: "The projects grid with tech filter chips" },
    ],
  },

  // MC SERVER (the same shots as the home, About and Contact banners)
  "8": {
    images: [
      { src: "/misc/mainslide/img2.webp", alt: "A glowing blue hall with the server's generator room" },
      { src: "/misc/mainslide/img1.webp", alt: "A pink-lit lounge built for the server" },
      { src: "/misc/mainslide/img3.webp", alt: "A lab corridor with green glass tanks" },
      { src: "/misc/mainslide/img4.webp", alt: "A long white sci-fi corridor" },
      { src: "/misc/mainslide/img5.webp", alt: "A white atrium around a glowing ore pillar" },
      { src: "/misc/mainslide/img6.webp", alt: "A neon purple lounge overlooking the map" },
      { src: "/misc/mainslide/img7.webp", alt: "A player in red armor by a red-lit glass tower" },
      { src: "/misc/mainslide/img8.webp", alt: "Players on a glowing blue walkway between server racks" },
    ],
  },
};
