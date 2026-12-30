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
    slug: "proxymaze-monitor",
    name: "ProxyMaze Monitor",
    summary:
      "A monitoring service that checks a pool of proxies, raises an alert when too many fail, and tells Slack, Discord and webhooks.",
    description:
      "ProxyMaze Monitor is a FastAPI and Docker service that checks proxies on a schedule and sends alerts to Slack, Discord and webhooks.",
    role: "Built for ProxyMaze’26 with team Cypher Sentinels. All 16 commits are mine.",
    when: "May 2026",
    highlights: [
      "Checks every proxy at the same time, every 5 seconds by default",
      "One alert per incident, closed automatically on recovery",
      "Failed deliveries are retried with longer waits each time",
    ],
    stack: ["Python", "FastAPI", "asyncio", "Docker", "Render", "Slack and Discord webhooks"],
    code: "https://github.com/Tharindu-Nimsara/proxymaze-cyphersentinels",
    problem: [
      "When a pool of servers starts to fail, someone has to know quickly. A tool that sends a message for every failed check gets ignored.",
      "The service had to notice a real incident, send one clear alert, and say when it was over.",
    ],
    flowTitle: "What happens when proxies start to fail",
    flow: [
      {
        title: "Check every proxy",
        detail: "All proxies are checked at once, and each result is added to that proxy’s history.",
        fallback: "A timeout counts as down, and one bad proxy does not hold up the rest.",
      },
      {
        title: "Measure the failure rate",
        detail: "The share of proxies that are down is compared with a 20% limit.",
      },
      {
        title: "Open one alert",
        detail: "Reaching the limit opens a single alert, which is updated while the problem lasts.",
      },
      {
        title: "Tell people",
        detail: "Slack, Discord and webhooks are notified in the background, so checks never wait.",
        fallback: "If a receiver is down, delivery is tried again, up to 5 seconds apart.",
      },
      {
        title: "Close the alert",
        detail: "When the rate falls below the limit, the alert is closed and a recovery message goes out.",
      },
    ],
    decisions: [
      {
        title: "No repeated messages",
        detail:
          "Each delivery is recorded by receiver, alert and event, so a message that got through is not sent again.",
      },
      {
        title: "Change settings while it runs",
        detail: "The check interval and timeout can be changed through the API without a restart.",
      },
      {
        title: "Easy to host and watch",
        detail:
          "It ships as a Docker image, with a health check for the host and a metrics endpoint that counts checks, alerts and deliveries.",
      },
    ],
    next: [
      "Store alerts in a database. They live in memory today, so a restart clears them.",
      "Give up on a receiver after a set time. Retries currently have no limit.",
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
    name: "Cypher Clean",
    detail: "Windows app that finds and clears old build folders such as node_modules. Has automatic updates, error monitoring and a paid Pro plan.",
    stack: "Electron, Node.js, Express, Sentry, GitHub Releases",
    url: "https://github.com/celestinel-team/cypher-clean-single-app",
    label: "Code",
  },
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
