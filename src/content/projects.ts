// Projects. The first list gets a full page each, the second is a short list.
// To add a project, copy an existing block and change the text.

export type FlowStep = {
  title: string;
  detail: string;
  /** What the system does when this step goes wrong. */
  fallback?: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  description: string; // used by search engines, keep under 160 characters
  role: string;
  when: string;
  highlights: string[];
  stack: string[];
  code: string;
  live?: { label: string; url: string };
  image?: { src: string; width: number; height: number; alt: string };
  problem: string[];
  flowTitle: string;
  flow: FlowStep[];
  decisions: { title: string; detail: string }[];
  next: string[];
};

export const projects: Project[] = [
  {
    slug: "snaplink",
    name: "SnapLink",
    summary:
      "A URL shortener I packaged with Docker and run on my own cloud server, with Nginx, HTTPS and a Redis cache.",
    description:
      "SnapLink is a URL shortener running on Oracle Cloud with Docker Compose, Nginx, HTTPS, Redis and PostgreSQL. See how it is built and deployed.",
    role: "Solo project, from database to deployment.",
    when: "March 2026",
    highlights: [
      "Runs on Oracle Cloud with Docker Compose, behind Nginx with HTTPS",
      "Popular links are served from Redis without touching the database",
      "Load test script for 100 users at once, written with k6",
    ],
    stack: ["Docker", "Docker Compose", "Nginx", "Oracle Cloud", "Redis", "PostgreSQL", "Node.js", "React"],
    code: "https://github.com/Tharindu-Nimsara/url-shortner",
    live: { label: "Open SnapLink", url: "https://snaplink.gleeze.com/" },
    image: {
      src: "/images/snaplink.webp",
      width: 1200,
      height: 750,
      alt: "SnapLink home page with one box to shorten a long URL and another to analyse a short URL",
    },
    problem: [
      "A link shortener looks simple, but every click has to be fast and every click also has to be counted. Doing both in order makes people wait for the counting.",
      "I built SnapLink to learn how caching, rate limiting and deployment work together in a real running service.",
    ],
    flowTitle: "What happens when someone opens a short link",
    flow: [
      {
        title: "Check Redis",
        detail: "If the link is in the cache, the visitor is redirected straight away.",
      },
      {
        title: "Ask PostgreSQL",
        detail: "Links that are not cached are looked up in the database, then cached for 24 hours.",
        fallback: "Unknown links return a 404. Expired links return a 410.",
      },
      {
        title: "Redirect",
        detail: "The visitor goes to the original page.",
      },
      {
        title: "Count the click",
        detail: "The click is saved in the background, so nobody waits for it.",
        fallback: "If saving fails, the visitor has already been redirected.",
      },
    ],
    decisions: [
      {
        title: "Limits should not take the service down",
        detail:
          "The rate limiter uses Redis. If Redis has a problem, requests are allowed through instead of blocking everyone.",
      },
      {
        title: "One image for every environment",
        detail:
          "The frontend reads its API address when the container starts, so moving to another server does not need a new build.",
      },
      {
        title: "One command to run everything",
        detail: "Docker Compose starts the frontend, backend, cache and HTTPS proxy together.",
      },
    ],
    next: [
      "Add a pipeline that tests and deploys every push.",
      "Match the cache time to the link’s expiry. A cached link can currently outlive its expiry date by up to a day.",
    ],
  },
  {
    slug: "lab-system",
    name: "Lab System",
    summary:
      "A management system for medical laboratories, with a GitHub Actions pipeline that tests the whole product on every push.",
    description:
      "A medical laboratory system built with Spring Boot, PostgreSQL and Next.js, tested on every push by a GitHub Actions pipeline.",
    role: "Solo project.",
    when: "July 2026",
    highlights: [
      "Three pipeline jobs: backend tests, frontend build and a browser test",
      "Backend tests run against a real PostgreSQL database",
      "10 versioned database migrations with Flyway",
    ],
    stack: ["GitHub Actions", "Java", "Spring Boot", "PostgreSQL", "Flyway", "Testcontainers", "Playwright", "Next.js"],
    code: "https://github.com/Tharindu-Nimsara/lab_system",
    problem: [
      "A laboratory takes payments and issues medical results from the same system, so a broken release is expensive.",
      "I built the system to register patients, bill tests, record results and print reports. Then I built a pipeline to catch mistakes before they reach a user.",
    ],
    flowTitle: "What GitHub Actions checks on every push",
    flow: [
      {
        title: "Start the pipeline",
        detail: "Every push and pull request, on any branch, starts three jobs side by side.",
      },
      {
        title: "Test the backend",
        detail: "The Java tests run against a real PostgreSQL 16 database.",
        fallback: "The tests wait until the database reports that it is healthy.",
      },
      {
        title: "Build the frontend",
        detail: "TypeScript types are checked, then the Next.js app is built.",
      },
      {
        title: "Use it like a receptionist",
        detail: "A real browser logs in, registers a patient and bills a test on the running system.",
        fallback: "The job checks the backend’s health for up to two minutes before the browser starts.",
      },
    ],
    decisions: [
      {
        title: "Migrations own the database",
        detail:
          "Flyway applies each schema change in order. The application only checks that the tables match, and never changes them itself.",
      },
      {
        title: "Settings come from the environment",
        detail:
          "The database address, mail server and laboratory details are environment variables, so the same build can run anywhere.",
      },
      {
        title: "Outside services are off by default",
        detail:
          "Email and WhatsApp delivery only turn on when they are configured, so the system starts without those accounts.",
      },
    ],
    next: [
      "Add a deployment step. The pipeline tests every push but does not release it yet.",
      "Automate encrypted database backups, and practise restoring them.",
    ],
  },
  {
    slug: "cypher-clean",
    name: "Cypher Clean",
    summary:
      "A Windows app that finds and clears old build folders such as node_modules, with automatic updates, error monitoring and a paid Pro plan.",
    description:
      "Cypher Clean is an Electron app that clears old build folders on Windows, with checked releases, automatic updates and error monitoring.",
    role: "I led a team of three. All 21 commits in this repository are mine.",
    when: "April to May 2026",
    highlights: [
      "Cleared 19 GB from 37 folders on my own computer",
      "Released through GitHub, with updates that install themselves",
      "Errors in the app are reported to Sentry",
    ],
    stack: ["Electron", "Node.js", "Express", "electron-builder", "GitHub Releases", "Sentry", "Vercel"],
    code: "https://github.com/celestinel-team/cypher-clean-single-app",
    live: { label: "Download for Windows", url: "https://www.cypherclean.app/" },
    image: {
      src: "/images/cypher-clean.webp",
      width: 1400,
      height: 1160,
      alt: "Cypher Clean app showing 7.85 GB that can be cleared from 30 folders, with a chart of the space used by each folder type",
    },
    problem: [
      "Every project leaves behind folders such as node_modules and .next. They can be rebuilt at any time, but they stay on the disk and fill it up.",
      "Cypher Clean looks for 17 kinds of these folders, shows how much space each one takes, and clears the ones you choose. Every user runs their own copy, so releases and updates needed as much care as the app itself.",
    ],
    flowTitle: "How a new version is released",
    flow: [
      {
        title: "Check the settings",
        detail: "A script checks the server address and the release token before anything is built.",
        fallback: "If a value is missing or points to a test server, the build stops.",
      },
      {
        title: "Build the installer",
        detail: "The app is packaged for Windows, and the server address is added at this point.",
      },
      {
        title: "Publish it",
        detail: "The installer goes to GitHub Releases, with a file that describes the new version.",
      },
      {
        title: "Update installed copies",
        detail: "The app looks for a new version at start-up and every 6 hours, then downloads it and restarts.",
        fallback: "If the check fails, the version already installed keeps working.",
      },
    ],
    decisions: [
      {
        title: "The AI key never reaches the user",
        detail:
          "Pro analysis runs through a separate backend that holds the key. The app only knows the backend’s address.",
      },
      {
        title: "Change settings without a release",
        detail:
          "The error reporting address and the checkout link come from the backend, so they can change without a new installer.",
      },
      {
        title: "Being offline does not lock anyone out",
        detail:
          "The licence is saved on the computer and checked again in the background each day. A network error does not remove Pro access.",
      },
    ],
    next: [
      "Move releases to GitHub Actions, so a new tag builds and publishes the installer.",
      "Show people exactly what will be sent before an AI analysis runs.",
    ],
  },
  {
    slug: "outlet-intelligence",
    name: "Outlet Intelligence",
    summary:
      "A model and web app that estimate how much 20,000 Sri Lankan shops could really sell, built for the final round of Data Storm 7.0.",
    description:
      "Data Storm 7.0 final-round project: a LightGBM pipeline and Streamlit app that estimate true sales potential for 20,000 Sri Lankan outlets.",
    role: "Team Cypher Sentinels. I made 32 of the 33 commits in the final-round repository.",
    when: "May 2026",
    highlights: [
      "20,000 outlets scored using 105 features each",
      "Every score comes with a plain-language reason",
      "LKR 5 million budget planned across 805 outlets",
    ],
    stack: ["Python", "LightGBM", "pandas", "SHAP", "cvxpy", "Streamlit"],
    code: "https://github.com/Tharindu-Nimsara/DataStorm7.0_Cypher_Sentinels_Round2_Enterprise_Codebase",
    image: {
      src: "/images/outlet-intelligence.webp",
      width: 1056,
      height: 636,
      alt: "Outlet Intelligence app showing one bakery’s predicted potential of 2,955 litres, its past peak of 2,117 litres, and a chart of what drove the score",
    },
    problem: [
      "Sales records only show what a shop managed to sell. A busy shop that runs out of stock every month looks average, so a simple model learns the shop’s limit instead of its demand.",
      "The task was to estimate the hidden demand for January 2026, then decide where to spend a promotion budget.",
    ],
    flowTitle: "How raw sales data becomes a budget plan",
    flow: [
      {
        title: "Clean the data",
        detail: "Seven checks run on the raw files.",
        fallback: "Bad rows are never dropped silently. They are set aside with a reason.",
      },
      {
        title: "Describe each shop",
        detail: "105 features per outlet, including nearby places collected from OpenStreetMap.",
      },
      {
        title: "Learn real demand",
        detail: "The model trains only on months when a shop was not limited by its supply.",
      },
      {
        title: "Keep predictions realistic",
        detail: "Scores stay above the shop’s proven history and below what its coolers can physically hold.",
      },
      {
        title: "Explain and allocate",
        detail: "Each score gets a written reason, and an optimiser spreads the budget for the most extra volume.",
        fallback: "If the language model is unavailable, a template writes the reason from the same numbers.",
      },
    ],
    decisions: [
      {
        title: "Two other methods as a cross-check",
        detail:
          "Tobit and Weibull models, which are designed for capped data, ranked the outlets in nearly the same order (rank correlation of about 0.90).",
      },
      {
        title: "Same input, same output",
        detail:
          "Every stage can be run again safely. A full second run produces identical files, so results can be checked by someone else.",
      },
      {
        title: "The app only reads results",
        detail:
          "It loads finished predictions and never retrains or calls an outside service, so it opens quickly and works offline.",
      },
    ],
    next: [
      "Compare the predictions with real sales once a supply-limited shop gets more stock.",
      "Host the app so people can try it without installing Python.",
    ],
  },
];

export const moreProjects = [
  {
    name: "MediMate",
    detail: "Medicine reminder app with caregiver alerts and 119 automated tests. Built in a team of three.",
    stack: "React Native, Firebase, Cloud Functions, Jest",
    url: "https://github.com/Tharindu-Nimsara/Medimate-Smart-medicine-reminder-app",
    label: "Code",
  },
  {
    name: "Spare Parts Store",
    detail: "Online shop with JWT login, admin and customer roles, and checkout that rolls back if anything fails.",
    stack: "Java, Spring Boot, MySQL, React",
    url: "https://github.com/Tharindu-Nimsara/spare-parts-ecommerce-springboot-react",
    label: "Code",
  },
  {
    name: "SLT Data Widget",
    detail: "Windows desktop widget that shows your SLT broadband balance and warns you when it runs low.",
    stack: "Python, Tkinter",
    url: "https://github.com/Tharindu-Nimsara/Data-balance-checker",
    label: "Code",
  },
  {
    name: "AI Chatbot API",
    detail: "Chatbot backend with saved conversations, API keys, rate limiting and automated tests.",
    stack: "Python, FastAPI, SQLite, pytest",
    url: "https://github.com/Tharindu-Nimsara/AI-Chatbot-API",
    label: "Code",
  },
  {
    name: "NexPosit",
    detail: "Social media planner for teams, with a calendar, roles and an approval step.",
    stack: "React, Express, Supabase",
    url: "https://nex-posit.vercel.app",
    label: "Live site",
  },
  {
    name: "HackathonX",
    detail: "Event website with a timeline, rules, FAQ and a delegate booklet viewer.",
    stack: "Next.js, Tailwind CSS",
    url: "https://hackathonx-black.vercel.app/",
    label: "Live site",
  },
];
