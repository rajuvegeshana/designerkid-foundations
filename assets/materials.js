/*
  All course material shown on the home page lives in this file.
  To add or change something, edit the lists below and save. No build step.

  A session:   { n, title, desc, kind, slides, practice }
    kind       "Practice" or "Project" shows a small tag. Leave it out for a normal lesson.
    slides     the Figma Slides link for the session.
    practice   optional. { label, url } adds a second button, e.g. the class file page.

  A download:  { title, desc, file, meta }  for a file in the downloads/ folder
               { title, desc, url,  meta }  for a link that opens elsewhere
*/
const F = "https://www.figma.com/slides/";
const CLASS_FILE = "https://www.figma.com/design/zTqkpU6krNMk4VL2Y5JEhz";

window.DK = {
  weeks: [
    {
      title: "Start & research",
      goal: "Pick a real problem",
      sessions: [
        { n: 1, title: "What is UI/UX?", desc: "UI vs UX, the design process and the Double Diamond", slides: F + "dq7hUY7f830RVZ1UMnssCP" },
        { n: 2, title: "Intro to Figma & FigJam", desc: "Interface, tools, shortcuts, sharing and whiteboards", kind: "Practice", slides: F + "B7bqaTDRDT7NMjWW8Oglb4" },
        { n: 3, title: "UX research & framing", desc: "Research methods, the 5 Whys and How Might We questions", slides: F + "4TDYhJeHlN4gNIcG9aPJJS" },
        { n: 4, title: "Problem statements", desc: "Write a list, score it and select one problem", kind: "Practice", slides: F + "DDonCvyWsHGDYbhqftzg5H" },
        { n: 5, title: "User interviews & surveys", desc: "Scripts, good questions and survey design", slides: F + "2Z1E5CN6dSwoBqOOg6EYvl" },
      ],
    },
    {
      title: "Users & structure",
      goal: "Understand users, map the flow",
      sessions: [
        { n: 6, title: "Interview sprint", desc: "Run real interviews and find your first insights", kind: "Practice", slides: F + "7pdUijyXyFVUqkoYtyVvKq" },
        { n: 7, title: "Personas & empathy maps", desc: "A proto-persona, then one built from your interviews", slides: F + "TXidvlTR13AlGYSUuXPevG" },
        { n: 8, title: "Affinity mapping & information architecture", desc: "Group findings, card sorting, sitemaps and navigation", slides: F + "SVQo1TaLoFiFernoCib6qW" },
        { n: 9, title: "User flows & task flows", desc: "Task analysis, entry points and unhappy paths", slides: F + "OUVgEABhxJvbTgzt11Cymy" },
        { n: 10, title: "Journey maps & user stories", desc: "Stages, emotions, pain points and “As a… I want…”", slides: F + "Dn5ZxDNRNyj1cCAT6lOu4N" },
      ],
    },
    {
      title: "Validate, wireframe & start UI",
      goal: "Back it up, sketch the screens",
      sessions: [
        { n: 11, title: "Qualitative & quantitative research", desc: "Metrics, funnels, mixed methods and bias", slides: F + "6aozPemX0CBA7m87UHnzbv" },
        { n: 12, title: "UX principles & usability", desc: "Hierarchy, Gestalt, affordance and feedback", slides: F + "rxjRfy5ymNmPiMrGy3uyhU", practice: { label: "Messy screen", url: CLASS_FILE + "?node-id=1-2" } },
        { n: 13, title: "UX laws & heuristics", desc: "Nielsen’s 10, plus Fitts, Hick, Jakob and Miller", slides: F + "KHNGedmSxFpkouXTPJ7Chp" },
        { n: 14, title: "Wireframes: low to high", desc: "Fidelity, patterns, annotation and Crazy 8s", kind: "Practice", slides: F + "K0sNRqn6TuIeMHutOMqr9I" },
        { n: 15, title: "Intro to UI & moodboards", desc: "Mood words, visual styles and building a moodboard", kind: "Practice", slides: F + "XimIFYRaZ8RbhFKa5Rhc6F" },
      ],
    },
    {
      title: "Visual UI design",
      goal: "Build a visual system",
      sessions: [
        { n: 16, title: "Color", desc: "Palettes, 60-30-10, semantic colors and contrast", slides: F + "2qrJamITDm4sZJRHVzrsG9" },
        { n: 17, title: "Typography", desc: "Families, weights, type scale and line height", slides: F + "5itHkMBpG1NWlR0Mvr8MpT", practice: { label: "Plain article", url: CLASS_FILE + "?node-id=1-3" } },
        { n: 18, title: "Layout, grids & spacing", desc: "Columns, margins, gutters and the 8pt system", slides: F + "JDUX2Fe5nydwJ2VGORnugz" },
        { n: 19, title: "UI components & states", desc: "Buttons, inputs, cards, navigation and their states", slides: F + "yEY0oeTK765p42ygsZE9UT" },
        { n: 20, title: "Design systems & accessibility", desc: "A first look at systems, and WCAG basics", slides: F + "jM80E8fo4aUw8tFsa575j9" },
      ],
    },
    {
      title: "Build, test & present",
      goal: "Ship and show your case study",
      sessions: [
        { n: 21, title: "Wireframes → UI", desc: "Turn your wireframes into finished screens", kind: "Practice", slides: F + "1bebq2Gw8H4km8TH2WUZgP" },
        { n: 22, title: "Responsive UI & UX writing", desc: "Breakpoints, iOS vs Material, and microcopy", slides: F + "APOvzkXjnjsNXJfZO1eQM9" },
        { n: 23, title: "Prototyping & usability testing", desc: "Clickable prototypes, then plan and run a test", slides: F + "sOQDqshbq42GWVVhf4Vn5Z" },
        { n: 24, title: "Project studio", desc: "Improve your design from test findings, with feedback", kind: "Project", slides: F + "Ilu3BEyea3PAfb2Y0aZy5S" },
        { n: 25, title: "Portfolio & case studies", desc: "What a portfolio is, case studies and final presentations", kind: "Project", slides: F + "fLoQU6EsFMjeqVzIDUzZhJ" },
      ],
    },
  ],

  downloads: [
    {
      group: "For this course",
      items: [
        { title: "Course plan", desc: "The full timetable: 25 weekday sessions or 12 weekend days, projects and what to bring.", file: "downloads/foundations-course-plan.pptx", meta: "PowerPoint · 147 KB" },
        { title: "Class file", desc: "Practice screens for Sessions 12 and 17. Duplicate it to your drafts before you edit.", url: CLASS_FILE, meta: "Figma file" },
        { title: "Typography in UI/UX design", desc: "A 45-slide deep dive that goes further than Session 17.", file: "downloads/typography-in-ui-ux-design.pdf", meta: "PDF · 1.7 MB", alt: { label: "PowerPoint", file: "downloads/typography-in-ui-ux-design.pptx" } },
      ],
    },
    {
      group: "What comes next",
      items: [
        { title: "Advanced UI/UX course plan", desc: "Research strategy, metrics, synthesis and leadership, for working designers.", file: "downloads/advanced-course-plan.pptx", meta: "PowerPoint · 141 KB" },
        { title: "Figma Master course plan", desc: "Auto Layout, components, variables, design systems and prototypes with logic.", file: "downloads/figma-master-course-plan.pptx", meta: "PowerPoint · 147 KB" },
      ],
    },
  ],
};
