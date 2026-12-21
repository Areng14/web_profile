import type { ApiProject, ApiSkill } from "./types";
import { SkillType } from "./types";

// Seed data: the projects and skills the site launched with. Copied into the
// database by app/lib/db/setup.ts on first deploy, and served directly when no
// DATABASE_URL is set (local dev). Edit content in the admin panel, not here.

// Ways to reach me, shown on the contact page. Leave a field empty to hide it.
export const contact = {
  email: "contact@arengdev.com",
  discord: "arengdev",
  github: "Areng14",
};

export const skills: ApiSkill[] = [
  // Languages
  {
    id: "python",
    skillName: "Python",
    description:
      "My go-to. BeeBOT, the model maker in BeePEE, weird image formats and a bunch of small tools.",
    color: "#4B8BBE",
    gradientColor: ["#3776AB", "#FFD43B"],
    gradientAngle: 45,
    icon: "/misc/skills/python.svg",
    skillType: SkillType.Lang,
  },
  {
    id: "javascript",
    skillName: "JavaScript",
    description:
      "BrowserQuiz, my Electron apps, and the browser games: the tower defense and the train one.",
    color: "#F7DF1E",
    gradientColor: ["#F7DF1E", "#C9A227"],
    gradientAngle: 45,
    icon: "/misc/skills/js.svg",
    skillType: SkillType.Lang,
  },
  {
    id: "java",
    skillName: "Java",
    description:
      "I don't get paid $127,500 a year, write banking systems, or code remote controls. It's here for CSA and Minecraft.",
    color: "#E76F00",
    gradientColor: ["#E76F00", "#B07219"],
    gradientAngle: 45,
    icon: "/misc/skills/java.svg",
    skillType: SkillType.Lang,
  },
  {
    id: "go",
    skillName: "Go",
    description:
      "For backends. SmartLung's API and the bank app's API are both Go, with Fiber.",
    color: "#00ADD8",
    gradientColor: ["#00ADD8", "#007D9C"],
    gradientAngle: 45,
    icon: "/misc/skills/go.svg",
    skillType: SkillType.Lang,
  },
  {
    id: "cpp",
    skillName: "C++",
    description:
      "Code for actual hardware: SmartLung's touchscreen device and the water monitor.",
    color: "#659AD2",
    gradientColor: ["#659AD2", "#00599C"],
    gradientAngle: 45,
    icon: "/misc/skills/cplusplus.svg",
    skillType: SkillType.Lang,
  },
  {
    id: "swift",
    skillName: "Swift",
    description:
      "Still learning this one. Nothing shipped yet.",
    color: "#F05138",
    gradientColor: ["#F05138", "#C1352A"],
    gradientAngle: 45,
    icon: "/misc/skills/swift.svg",
    skillType: SkillType.Lang,
  },
  {
    id: "csharp",
    skillName: "C#",
    description:
      "Traffic Sim is all C#: how cars follow each other, who goes first at a junction, and the editor tools that build its scenes.",
    color: "#9B4F96",
    gradientColor: ["#9B4F96", "#68217A"],
    gradientAngle: 45,
    icon: "/misc/skills/csharp.svg",
    skillType: SkillType.Lang,
  },

  // Frameworks
  {
    id: "electron",
    skillName: "Electron",
    description:
      "Desktop apps, with installers, auto-updates and crash reports.",
    color: "#9FEAF9",
    gradientColor: ["#2B2E3A", "#47848F"],
    gradientAngle: 45,
    icon: "/misc/skills/electron.svg",
    skillType: SkillType.Framework,
  },
  {
    id: "nodejs",
    skillName: "Node.js",
    description:
      "BrowserQuiz's server, and the parts of my desktop apps you don't see, like file handling and build tools.",
    color: "#5FA04E",
    gradientColor: ["#3C873A", "#215732"],
    gradientAngle: 45,
    icon: "/misc/skills/nodejs.svg",
    skillType: SkillType.Framework,
  },
  {
    id: "nextjs",
    skillName: "Next.js",
    description:
      "This site, AlgebraLoop and SmartLung's dashboard.",
    color: "#FFFFFF",
    gradientColor: ["#444444", "#000000"],
    gradientAngle: 45,
    icon: "/misc/skills/nextjs.svg",
    skillType: SkillType.Framework,
  },
  {
    id: "unity",
    skillName: "Unity",
    description:
      "Traffic Sim, a 2D city game in Unity 6. It runs on desktop and in the browser.",
    color: "#FFFFFF",
    gradientColor: ["#3A3A3A", "#000000"],
    gradientAngle: 45,
    icon: "/misc/skills/unity.svg",
    skillType: SkillType.Framework,
  },

  // Tools
  {
    id: "docker",
    skillName: "Docker",
    description:
      "How I ship servers. BrowserQuiz runs on it, and SmartLung's API fits in about 8 MB.",
    color: "#2496ED",
    gradientColor: ["#2496ED", "#1D63ED"],
    gradientAngle: 45,
    icon: "/misc/skills/docker.svg",
    skillType: SkillType.Tools,
  },

  // Design Tools
  {
    id: "adobe",
    skillName: "Adobe",
    description:
      "Photoshop and Illustrator for logos, icons and UI stuff.",
    color: "#FF3B30",
    gradientColor: ["#FF0000", "#990000"],
    gradientAngle: 45,
    icon: "/misc/skills/adobe.svg",
    skillType: SkillType.DesignTools,
  },
];

export const projects: ApiProject[] = [
  {
    id: "20",
    name: "BrowserQuiz",
    kind: "Web app",
    platform: "Browser",
    description:
      "A quiz and exam app for CS and math classes. Students write real code and it gets graded almost instantly. My school ran its AP CS midterms on it.",
    gradientColor: ["#22C55E", "#0EA5E9"],
    gradientAngle: 45,
    gitRepo: "Areng14/BrowserQuiz",
    skillId: ["javascript", "nodejs", "python", "docker"],
    hasUsers: true,
  },
  {
    id: "9",
    name: "BeePEE",
    kind: "Desktop app",
    platform: "Windows · Linux",
    description:
      "An editor for making your own Portal 2 puzzle items with BEEmod. Give it some level geometry, press one button, and you get a real game model.",
    gradientColor: ["#E3C83A", "#D88D5E"],
    gradientAngle: 45,
    gitRepo: "BeemodTools/BeePEE",
    skillId: ["electron", "javascript", "nodejs", "python"],
    hasUsers: true,
  },
  {
    id: "16",
    name: "SmartLung",
    kind: "IoT platform",
    platform: "ESP32 · Web",
    description:
      "A breathing trainer for older patients that I made with a team for WICO 2026. The patient gets a touchscreen device that reads their breath and pulse, and the clinic gets a dashboard. It's a prototype.",
    gradientColor: ["#659AD2", "#00ADD8"],
    gradientAngle: 45,
    gitRepo: "",
    skillId: ["cpp", "go", "nextjs", "docker"],
    prototype: true,
  },
  {
    id: "18",
    name: "Water Monitor",
    kind: "IoT device",
    platform: "Arduino · Telegram",
    description:
      "Clean water for a rural school in Thailand. Sponsors paid for a filter and a solar pump, and I built an Arduino monitor that sends water readings over Telegram.",
    gradientColor: ["#659AD2", "#26A5E4"],
    gradientAngle: 45,
    gitRepo: "",
    skillId: ["cpp"],
    hasUsers: true,
  },
  {
    id: "11",
    name: "BeeBOT",
    kind: "Discord bot",
    platform: "Discord",
    description:
      "The Discord bot for the BeemodTools server. It catches scams with a model I fine-tuned, and an AI agent sorts BeePEE's crash reports.",
    gradientColor: ["#4B8BBE", "#5865F2"],
    gradientAngle: 45,
    gitRepo: "",
    skillId: ["python"],
    hasUsers: true,
  },
  {
    id: "12",
    name: "AlgebraLoop",
    kind: "Web app",
    platform: "Browser",
    description:
      "Math practice from Algebra 1 to AP Calc. It makes every problem itself and grades it too, so you don't run out.",
    gradientColor: ["#6366F1", "#8B5CF6"],
    gradientAngle: 45,
    gitRepo: "",
    skillId: ["nextjs"],
  },
  {
    id: "19",
    name: "Traffic Sim",
    kind: "Game",
    platform: "Browser",
    description:
      "A chill city builder about why more roads don't always fix traffic. Draw roads, place homes and jobs, time the lights, and try not to go bankrupt.",
    gradientColor: ["#2D6CDF", "#11AD97"],
    gradientAngle: 45,
    gitRepo: "",
    skillId: ["csharp", "unity"],
    playUrl: "/games/traffic-sim",
  },
  {
    id: "13",
    name: "Railway Signalling Sim",
    kind: "Game",
    platform: "Browser",
    description:
      "You're the signaller for a made-up railway with 8 zones. A real interlocking decides which routes you can set. It comes with a 20-page rule book, for some reason.",
    gradientColor: ["#F59E0B", "#DC2626"],
    gradientAngle: 45,
    gitRepo: "",
    skillId: ["javascript"],
    playUrl: "/games/signalling",
  },
  {
    id: "14",
    name: "Tower Defense",
    kind: "Game",
    platform: "Browser",
    description:
      "A 3D tower defense with 20 towers, 28 enemy types and 50 waves. The hardest mode takes things away from you instead of just adding health.",
    gradientColor: ["#10B981", "#0EA5E9"],
    gradientAngle: 45,
    gitRepo: "",
    skillId: ["javascript"],
    playUrl: "/games/td",
  },
  {
    id: "10",
    name: "Bank App",
    kind: "Web app",
    platform: "Web",
    description:
      "A full banking app where you can sign up, deposit, withdraw and send money to other users. The money isn't real.",
    gradientColor: ["#00ADD8", "#2496ED"],
    gradientAngle: 45,
    gitRepo: "",
    skillId: ["nextjs", "go", "docker"],
    graveyard: true,
    causeOfDeath: "Made a nice tutorial, and that's all it needed to be.",
  },
  {
    id: "1",
    name: "BPE",
    kind: "Desktop app",
    platform: "Desktop",
    description:
      "My first editor for BEEmod packages, made in Python. v3 even had plugins.",
    gradientColor: ["rgb(217, 211, 43)", "rgb(216, 141, 94)"],
    gradientAngle: 45,
    gitRepo: "BeePackageEditor",
    skillId: ["python"],
    graveyard: true,
    causeOfDeath: "Replaced by BeePEE, a full rewrite.",
  },
  {
    id: "2",
    name: "TR",
    kind: "Desktop app",
    platform: "Desktop",
    description:
      "Runs a whole pile of student scripts at once so teachers can grade them in one go. It warns you if a script imports something weird.",
    gradientColor: ["rgb(30, 192, 70)", "rgb(72, 99, 52)"],
    gradientAngle: 45,
    gitRepo: "TestRunner",
    skillId: ["python", "javascript", "electron", "nodejs"],
    graveyard: true,
    causeOfDeath: "Grading season ended.",
  },
  {
    id: "3",
    name: "Blank",
    kind: "File format",
    platform: "Python",
    description:
      "An image format made only of whitespace. Spaces and tabs are the RGB values, and a new line starts the next row. The file just looks empty.",
    gradientColor: ["rgb(35, 71, 169)", "rgb(45, 151, 163)"],
    gradientAngle: 45,
    gitRepo: "blank",
    skillId: ["python"],
    graveyard: true,
    causeOfDeath: "Turned out to make files larger, not smaller.",
  },
  {
    id: "4",
    name: "SCR ATO",
    kind: "Automation",
    platform: "Desktop",
    description:
      "Drives trains by itself in Stepford County Railway. It reads the screen with OCR and decides what to press.",
    gradientColor: ["rgb(35, 111, 173)", "rgb(40, 44, 121)"],
    gradientAngle: 45,
    gitRepo: "scr-ato",
    skillId: ["python"],
    graveyard: true,
    causeOfDeath: "Lack of motivation",
  },
  {
    id: "5",
    name: "Graph IMG",
    kind: "File format",
    platform: "Python",
    description:
      "An image format where you draw everything with math functions, in a small language I made up for it.",
    gradientColor: ["rgb(80, 35, 169)", "rgb(155, 45, 163)"],
    gradientAngle: 45,
    gitRepo: "GraphIMG",
    skillId: ["python"],
    graveyard: true,
    causeOfDeath: "Desmos and SVG already do this, and better.",
  },
  {
    id: "6",
    name: "Website",
    kind: "Website",
    platform: "Web",
    description:
      "This site. It's made with Next.js, and I can fix a typo from my own admin panel without redeploying it.",
    gradientColor: ["rgb(182, 37, 88)", "rgb(140, 49, 185)"],
    gradientAngle: 45,
    gitRepo: "web_profile",
    skillId: ["nextjs", "nodejs"],
  },
  {
    id: "7",
    name: "Yapper",
    kind: "Desktop app",
    platform: "Desktop",
    description:
      "A desktop chat app made with Electron. Never got finished.",
    gradientColor: ["rgb(157, 95, 33)", "rgb(177, 48, 109)"],
    gradientAngle: 45,
    gitRepo: "",
    skillId: ["javascript", "electron", "nodejs"],
    graveyard: true,
    causeOfDeath: "Discord exists, and the motivation didn't.",
  },
  {
    id: "8",
    name: "MC SERVER",
    kind: "Game server",
    platform: "Minecraft",
    description:
      "A Minecraft minigames server with the games coded in Java, like KitPVP Duels and Extreme Hide and Seek.",
    gradientColor: ["rgb(0, 151, 161)", "rgb(164, 0, 153)"],
    gradientAngle: 45,
    gitRepo: "",
    skillId: ["java"],
    graveyard: true,
    causeOfDeath: "Ran out of motivation.",
  },
  {
    id: "15",
    name: "Music Visualizer",
    kind: "CLI tool",
    platform: "Python",
    description:
      "Turns an MP3 into a video of a cube bouncing to the beat. Bass makes it bigger, treble rounds its corners, and louder parts make it glow more.",
    gradientColor: ["#4B8BBE", "#A855F7"],
    gradientAngle: 45,
    gitRepo: "",
    skillId: ["python"],
    graveyard: true,
    causeOfDeath: "Never found a real use for it.",
  },
  {
    id: "17",
    name: "Chaos Encryptor",
    kind: "CLI tool",
    platform: "Terminal",
    description:
      "A toy cipher. It hides your message between random characters, then shifts, reverses, XORs and shuffles it. It decrypts every message before giving it to you, to make sure you can get it back.",
    gradientColor: ["#4B8BBE", "#10B981"],
    gradientAngle: 45,
    gitRepo: "",
    skillId: ["python"],
    graveyard: true,
    causeOfDeath: "Used on one project, then lost its charm.",
  },
];
