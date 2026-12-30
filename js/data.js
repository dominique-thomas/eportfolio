/*
  Project: ePortfolio
  Description: Portfolio settings, keyword definitions, and project content.
  Author: Dominique Thomas (github.com/dominique-thomas)
  Usage: Publicly accessible for demonstration and educational reference. Viewing is permitted; reuse, modification, or redistribution requires prior written permission.
*/

//----------------------------------
//  Portfolio Settings
//----------------------------------
const portfolioOwner = {
    name: "Dominique Thomas",

    theme: {
        mode: "light",
        accent: "#5B3FD9"
    },

    hero: {
        headline: "Hi, I'm Dominique.",
        highlight: "Dominique.",
        subline: "I explore ideas, design experiences, and build tools to simplify repetitive tasks."
    },

    about: [
    "I'm Dominique, an instructional designer with a background in UX, multimedia, front-end development, and applied AI. I've spent over 10 years creating interactive learning experiences, simulations, and tools that make complex topics easier to understand.",
    "I like understanding how a process works from start to finish, then finding the steps that can be simplified or automated. Whether it's building a custom tool, automating a tedious workflow, or prototyping a new experience, I'm drawn to practical solutions that make things simpler and more intuitive for the people using them."
    ],

    toolkit: [
        { label: "Authoring", tools: ["Articulate Storyline 360", "Articulate Rise 360", "Adobe Captivate"] },
        { label: "Design & Media", tools: ["Adobe Creative Suite", "Canva"] },
        { label: "Development", tools: ["HTML", "CSS", "JavaScript", "SQL", "Unity 3D"] },
        { label: "LMS & Standards", tools: ["Blackboard", "Moodle", "Cornerstone (Saba)", "SCORM"] },
        { label: "Workflow", tools: ["Git", "GitHub", "Jira", "MS Project"] },
        { label: "Applied AI", tools: ["ChatGPT", "Claude", "Gemini"] }
    ],

    stats: [
        { number: 10, suffix: "+", label: "Years of experience" },
        { number: 200, suffix: "+", label: "Learning & media projects" },
        { number: 50, suffix: "+", label: "Simulations & videos" }
    ],

    contact: {
        heading: "Let's work together",
        text: "Have a project, an idea, or just want to say hi? I'd love to hear from you.",
        button: {
            label: "Connect on LinkedIn",
            url: "https://www.linkedin.com/in/dominique-thomas-ab56b433/"
        }
    },

    socials: [
        { label: "LinkedIn", url: "https://www.linkedin.com/in/dominique-thomas-ab56b433/" },
        { label: "YouTube", url: "https://www.youtube.com/@thesoftstackstudio" },
        { label: "Blog", url: "https://softstack-notes.hashnode.dev/" }
    ],

    blogUrl: "https://softstack-notes.hashnode.dev/",

    moreWork: {
        desktop: 6,
        mobile: 4
    }
};

//----------------------------------
//  Project Keywords
//----------------------------------
const projectKeywords = {
    ar: "Augmented Reality",
    vr: "Virtual Reality",
    instructionalDesign: "Instructional Design",
    simulation: "Simulation",
    elearning: "eLearning",
    ai: "Applied AI",
    webDesign: "Web Design",
    ux: "UX Design",
    multimedia: "Multimedia Design",
    video: "Video Production",
    branding: "Branding",
    graphicDesign: "Graphic Design",
    threeD: "3D Design",
    gamification: "Gamification",
    professional: "Professional Project",
    personal: "Personal Project",
    microlearning: "Microlearning",
    automation: "Automation",
    prototyping: "Rapid Prototyping",
    systemsDesign: "Systems Design",
    workflowDesign: "Workflow Design",
    toolDevelopment: "Tool Development",
    accessibility: "Accessibility"
};

//----------------------------------
//  Program Keywords
//----------------------------------
const programKeywords = {
    storyline: "Articulate Storyline 360",
    rise: "Articulate Rise 360",
    captivate: "Adobe Captivate",
    photoshop: "Adobe Photoshop",
    premierePro: "Adobe Premiere Pro",
    audition: "Adobe Audition",
    canva: "Canva",
    webDesign: "Web Design",
    unity: "Unity 3D",
    blackboard: "Blackboard LMS",
    moodle: "Moodle LMS",
    scorm: "SCORM-Compliant LMSs",
    chatgpt: "ChatGPT",
    claude: "Claude",
    gemini: "Gemini",
    generativeAI: "Generative AI Tools",
    adobe3D: "Adobe Substance 3D / Dimension",
    heygen: "HeyGen",
    geminiApi: "Gemini API",
    firebase: "Firebase",
    animate: "Adobe Animate",
    elevenlabs: "ElevenLabs",
    unreal: "Unreal Engine (MetaHuman)",
    webSpeech: "Web Speech API",
    aframe: "A-Frame / AR.js",
    jszip: "JSZip"
};

//----------------------------------
//  Portfolio Projects
//----------------------------------
let data = [
    {
        id: "QUICK_STEP",
        featured: true,
        title: "QuickStep Builder",
        year: "2026",
        keywords: [
            projectKeywords.instructionalDesign,
            projectKeywords.elearning,
            projectKeywords.workflowDesign,
            projectKeywords.toolDevelopment,
            projectKeywords.ux,
            projectKeywords.personal
        ],
        programs: [
            programKeywords.webDesign
        ],
        description: "A browser-based tool that turns screenshots into step-by-step procedural guides with interactive walkthroughs and printable instructions.",
        details: "QuickStep Builder is a browser-based tool for creating visual, step-by-step guides from screenshots. Authors can mark interactive hotspots, add concise instructions, and arrange steps into a guided walkthrough. Each guide can be exported as a standalone HTML file with both an interactive view and a printable written version, giving readers the flexibility to follow procedures in the way that works best for them.",
        demo: [
            { title: "Visit QuickStep Builder", link: "https://dominique-thomas.github.io/quickstep-builder" },
            { label: "Sample guide", link: "https://dominique-thomas.github.io/quickstep-builder/sample-guide/share-a-folder-with-your-team.html" }
        ],
        blogPost: "https://softstack-notes.hashnode.dev/quickstep-builder-a-flexible-approach-to-step-by-step-guides",
        specialNote: false,
        videoUrls: [],
        imageRange: 5
     },    

     {
        id: "LEARNER_LENS",
        featured: true,
        title: "Learner Lens",
        year: "2026",
        keywords: [
            projectKeywords.instructionalDesign,
            projectKeywords.elearning,
            projectKeywords.accessibility,
            projectKeywords.workflowDesign,
            projectKeywords.toolDevelopment,
            projectKeywords.automation,
            projectKeywords.ux,
            projectKeywords.personal
        ],
        programs: [
               programKeywords.webDesign,
               programKeywords.scorm,               
               programKeywords.jszip
        ],
        description: "A browser-based tool that reviews HTML and SCORM courses for possible learning challenges, accessibility issues, and technical problems.",
        details: "Learner Lens is a browser-based tool that helps course developers identify opportunities to improve their online learning experiences. It reviews HTML courses and SCORM packages, offering observations on learning design and technical considerations. Its recommendations are intended to support the review process and inform design decisions, while leaving room for the context, audience, and learning goals of each course.",
        demo: [
            { title: "Visit Learner Lens", link: "https://dominique-thomas.github.io/learner-lens/" },
            { label: "Sample course (ZIP)", link: "https://dominique-thomas.github.io/learner-lens/sample-course/house_care_basics_scorm.zip" }
        ],
        blogPost: "https://softstack-notes.hashnode.dev/learner-lens-an-approach-to-course-reviews",
        specialNote: false,
        videoUrls: [],
        imageRange: 6
    },

    {
        id: "MICRO_SNAP",
        featured: true,
        title: "MicroSnap Builder",
        year: "2025",
        keywords: [
            projectKeywords.microlearning,
            projectKeywords.toolDevelopment,
            projectKeywords.automation,
            projectKeywords.workflowDesign,
            projectKeywords.instructionalDesign,
            projectKeywords.personal
        ],
        programs: [
            programKeywords.webDesign
        ],
        description: "A browser-based app for building micro-lessons and quick reference cards that export as a single HTML file.",
        details: "I built MicroSnap to simplify how I create short learning content, from quick lessons to reference cards. Users can build slides in an interactive editor, generate them from a JSON file, or send slide data to a REST API that returns a finished deck. Each deck exports as a single HTML file that can be embedded in internal websites, LMS modules, or authoring tools that support iframes.",
        demo: [
            { title: "Visit MicroSnap Builder", link: "https://microsnap-builder.netlify.app" },
            { label: "Sample JSON", link: "https://microsnap-builder.netlify.app/microsnap_example.json" }
        ],
        blogPost: "",
        specialNote: false,
        videoUrls: [],
        imageRange: 3
    },

    {
        id: "STEADY_TALK",
        featured: false,
        title: "Steady Talk Interview Simulation",
        year: "2025",
        keywords: [
            projectKeywords.instructionalDesign,
            projectKeywords.simulation,
            projectKeywords.ai,
            projectKeywords.webDesign,
            projectKeywords.personal
        ],
        programs: [
            programKeywords.webDesign,
            programKeywords.photoshop,
            programKeywords.premierePro,
            programKeywords.generativeAI,
            programKeywords.heygen
        ],
        description: "An interview simulation where learners practice answering questions out loud across three stages of the interview process.",
        details: "Steady Talk grew out of my own need for a low-stakes way to practice interviews out loud and track my progress. Learners choose an industry (IT, healthcare, or industrial) and work through three interview stages: prescreening, hiring manager, and team fit. Speech recognition checks their answers for industry-relevant keywords, a virtual mentor offers tips between stages, and learners can export their transcripts for review. The interviewers and mentor were created using HeyGen.",
        demo: [
            { title: "Visit Steady Talk Simulation", link: "https://dominique-thomas.github.io/steady-talk" }
        ],
        blogPost: "",
        specialNote: false,
        videoUrls: [],
        imageRange: 4
    },

    {
        id: "VIRTU_CARE",
        title: "VirtuCare Patient Simulation",
        year: "2025",
        keywords: [
            projectKeywords.instructionalDesign,
            projectKeywords.simulation,
            projectKeywords.webDesign,
            projectKeywords.personal
        ],
        programs: [
            programKeywords.webDesign,
            programKeywords.unreal,
            programKeywords.webSpeech,
            programKeywords.premierePro
        ],
        description: "A voice-based simulation where learners practice interviewing a virtual patient.",
        details: "VirtuCare is an experiment in using browser-based speech recognition to support conversation practice. I chose a patient interview as the scenario because it relies heavily on asking questions and gathering information through conversation. Learners speak with one of two randomly selected patients, each with their own personality, lifestyle, and clinical scenarios. Hints are available throughout the conversation, and a final summary highlights what learners covered, what they missed, and why those details matter. The patients were created using MetaHuman in Unreal Engine, with responses triggered through keyword recognition using the Web Speech API.",
        demo: [
            { title: "Visit VirtuCare Simulation", link: "https://dominique-thomas.github.io/virtu-care/" }
        ],
        blogPost: "",
        specialNote: false,
        videoUrls: [],
        imageRange: 4
    },

    {
        id: "MENTOR_SPACE",
        title: "Mentor Space Leadership Simulation",
        year: "2025",
        keywords: [
            projectKeywords.instructionalDesign,
            projectKeywords.simulation,
            projectKeywords.ai,
            projectKeywords.systemsDesign,
            projectKeywords.personal
        ],
        programs: [
            programKeywords.webDesign,
            programKeywords.photoshop,
            programKeywords.gemini,
            programKeywords.geminiApi,
            programKeywords.firebase            
        ],
        description: "A leadership simulation where learners explore their leadership style with an AI-powered virtual mentor.",
        details: "I built Mentor Space when I stepped into my first team lead role, partly to explore leadership myself and partly to see how AI could support a learning experience. Learners take a short quiz to identify their leadership style and receive AI-generated insights based on their results. Each session pairs the learner with a randomly selected mentor whose leadership approach emphasizes empathy, communication, diplomacy, or discipline. These approaches shape the mentor's personality, tone, and responses. The mentors use the Gemini API, with a Firebase-backed fallback that switches to prewritten responses when the monthly free prompt limit is reached.",
        demo: [
            { title: "Visit Mentor Space Simulation", link: "https://leadership-ai-project.web.app/" }
        ],
        blogPost: "",
        specialNote: false,
        videoUrls: [],
        imageRange: 4
    },

    {
        id: "TRBL_AR",
        title: "TroubleshootAR Diagnostic Tool",
        year: "2025",
        keywords: [
            projectKeywords.instructionalDesign,
            projectKeywords.simulation,
            projectKeywords.ar,
            projectKeywords.prototyping,
            projectKeywords.personal
        ],
        programs: [
            programKeywords.webDesign,
            programKeywords.aframe,
            programKeywords.canva
        ],
        description: "An augmented reality tool that guides IT students through the early stages of hardware troubleshooting.",
        details: "I was interested in using Augmented Reality (AR) to support hands-on learning by bringing instructional guidance into the physical workspace. Learners scan AR markers placed around the workspace to access checklists for power, cables, network, and devices, recording their observations as they inspect each area. At the end of the session, learners receive a summary of their notes to share with classmates or the instructor. An accompanying instructor guide covers setup, marker placement, and how to facilitate the activity in class. The tool was built with A-Frame and AR.js.",
        demo: [
            { title: "Visit TroubleshootAR Prototype", link: "https://dominique-thomas.github.io/troubleshoot-ar/" }
        ],
        blogPost: "https://softstack-notes.hashnode.dev/troubleshootar-an-approach-to-it-troubleshooting",
        specialNote: false,
        videoUrls: [],
        imageRange: 4
    },

    {
        id: "DAILY_UPLIFT",
        title: "Daily Uplift PWA",
        year: "2025",
        keywords: [
            projectKeywords.webDesign,
            projectKeywords.prototyping,
            projectKeywords.personal
        ],
        programs: [
            programKeywords.canva,
            programKeywords.webDesign
        ],
        description: "A progressive web app that displays a new affirmation each day.",
        details: "I built Daily Uplift to experiment with progressive web app development, particularly installation and offline functionality without the need for an app store. I kept the experience simple: one daily affirmation, no navigation, and no accounts. Affirmations cycle without repeating, and the app remembers the user's light or dark theme preference.",
        demo: [
            { title: "Visit Daily Uplift PWA", link: "https://dominique-thomas.github.io/Daily-Uplift/" }
        ],
        blogPost: "https://softstack-notes.hashnode.dev/daily-uplift-a-mindful-pwa-for-affirmations",
        specialNote: false,
        videoUrls: [],
        imageRange: 2
    },

    {
        id: "UNA_TRAIN",
        title: "Unanet eLearning Website, Training, & Simulation",
        year: "2024",
        keywords: [
            projectKeywords.instructionalDesign,
            projectKeywords.simulation,
            projectKeywords.elearning,
            projectKeywords.webDesign,
            projectKeywords.personal
        ],
        programs: [
            programKeywords.webDesign,
            programKeywords.photoshop,
            programKeywords.premierePro,
            programKeywords.animate,
            programKeywords.audition,
            programKeywords.elevenlabs,
            programKeywords.scorm
        ],
        description: "A training website where learners explore and practice Unanet timesheet workflows.",
        details: "I wanted more flexibility than a traditional authoring tool offered, particularly in how learner progress was tracked and how the simulation worked. To address this, I built a custom course shell with its own SCORM tracking. Within the course, learners watch video tutorials, complete assessments, and practice entering time in a simulated Unanet interface. The simulation was developed in Adobe Animate. Narration was generated using ElevenLabs, audio and video were edited in Premiere Pro and Audition, and visuals were created in Photoshop.",
        demo: [
            { title: "Visit Unanet Training Website", link: "https://dominique-thomas.github.io/unanet-training/" }
        ],
        blogPost: "",
        specialNote: false,
        videoUrls: [],
        imageRange: 4
    },

    {
        id: "DINN_SIMU",
        title: "Pre-Dinner Prep Simulation",
        year: "2024",
        keywords: [
            projectKeywords.instructionalDesign,
            projectKeywords.simulation,
            projectKeywords.multimedia,
            projectKeywords.personal
        ],
        programs: [           
            programKeywords.webDesign,
            programKeywords.unity,
            programKeywords.photoshop,
            programKeywords.premierePro,
            programKeywords.audition,
            programKeywords.elevenlabs
        ],
        description: "A 3D simulation where learners complete household tasks in a virtual home.",
        details: "I was interested in how 3D environments could support learning tasks that involve navigating a space, interacting with objects, and completing physical routines. I chose pre-dinner preparation as a simple scenario to test these interactions before exploring more complex applications. Learners move through a virtual home and complete a series of household tasks in preparation for dinner. Visual assets and textures were created in Photoshop, the environment and interactions were developed in Unity, and audio and video were edited in Premiere Pro and Audition.",
        demo: [
            { title: "Visit Pre-Dinner Prep Simulation", link: "https://dominique-thomas.github.io/pre-dinner-prep-simulation/" }
        ],
        blogPost: "",
        specialNote: false,
        videoUrls: [],
        imageRange: 3
    },    

    {
        id: "CBY_SEC",
        title: "Cybersecurity Challenge Prototype",
        year: "2012",
        keywords: [
            projectKeywords.instructionalDesign,
            projectKeywords.gamification,
            projectKeywords.simulation,
            projectKeywords.professional
        ],
        programs: [
            programKeywords.captivate,
            programKeywords.unity,
            programKeywords.photoshop
        ],
        description: "A game-based prototype where learners explore a virtual office and identify security threats.",
        details: "For this prototype, I explored an environment-based approach to security awareness training, using a virtual office as the setting. Since I couldn't directly integrate Unity with Captivate at the time, I rendered the office scenes in Unity and imported them into Captivate as still images. Learners explore different office departments, identify potential security risks, and receive immediate feedback on their decisions. Visual assets were refined in Photoshop.",
        demo: [],
        blogPost: "",
        specialNote: true,
        videoUrls: [],
        imageRange: 5
    }

];