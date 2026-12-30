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
    slug: "medimate",
    name: "MediMate",
    summary:
      "An Android app that reminds people to take their medicine and alerts their caregivers when something goes wrong.",
    description:
      "MediMate is a React Native and Firebase app for medicine reminders, caregiver monitoring and emergency SOS alerts, with 119 automated tests.",
    role: "Team of three for our Mobile Computing course. Most of the commits are mine.",
    when: "May to July 2026",
    highlights: [
      "119 automated tests across 14 suites",
      "Reminders ring and read aloud with no internet connection",
      "Caregivers only see what the patient has approved",
    ],
    stack: ["React Native", "Firebase Auth", "Cloud Firestore", "Cloud Functions", "Notifee", "Jest"],
    code: "https://github.com/Tharindu-Nimsara/Medimate-Smart-medicine-reminder-app",
    problem: [
      "Missing doses is common, and it hits older people and people with several conditions hardest. The family members who look after them usually find out too late.",
      "MediMate gives the patient loud, spoken, full-screen reminders, and gives a linked caregiver a view of which doses were taken or missed.",
    ],
    flowTitle: "What happens when a patient holds the SOS button",
    flow: [
      {
        title: "Read the phone’s location",
        detail: "The app asks GPS for the current position.",
        fallback: "If GPS fails, the alert still goes out and tells caregivers to call.",
      },
      {
        title: "Attach medical details",
        detail: "Blood type, conditions, allergies and emergency contacts are copied into the alert.",
      },
      {
        title: "Alert every linked caregiver",
        detail: "Each caregiver’s phone rings with an alarm and shows where the patient is.",
        fallback: "If one alert fails, the others are still sent and the failure is recorded.",
      },
      {
        title: "Save the event",
        detail: "The SOS stays open until it is resolved, and each caregiver is only rung once.",
      },
    ],
    decisions: [
      {
        title: "One file talks to the database",
        detail:
          "Every service goes through a single Firestore module. Tests replace that one module, so the logic can be tested without a phone or a Firebase project.",
      },
      {
        title: "Built for older users first",
        detail:
          "Buttons are at least 60 pixels tall, contrast is high, and one colour is reserved for emergencies only.",
      },
      {
        title: "The AI key never reaches the phone",
        detail:
          "The medicine assistant runs through a Cloud Function that holds the key. It answers general questions and refuses to diagnose or change doses.",
      },
    ],
    next: [
      "Send alerts through push notifications. Today the caregiver’s app has to be running for the alarm to ring.",
      "Add Sinhala and Tamil. The data model already stores a language choice.",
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
  {
    slug: "snaplink",
    name: "SnapLink",
    summary:
      "A URL shortener with click analytics, running on its own server with Docker, Nginx and a Redis cache.",
    description:
      "SnapLink is a full-stack URL shortener built with React, Node.js, PostgreSQL and Redis, deployed with Docker and Nginx on Oracle Cloud.",
    role: "Solo project, from database to deployment.",
    when: "March 2026",
    highlights: [
      "Popular links are served from Redis without touching the database",
      "Limits each visitor to 10 new links a minute",
      "Load test script for 100 users at once, written with k6",
    ],
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Redis", "Docker", "Nginx", "Oracle Cloud"],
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
        title: "Index the columns that get searched",
        detail:
          "Lookups use the short code, and analytics group by date, so both columns have database indexes.",
      },
      {
        title: "One command to run everything",
        detail: "Docker Compose starts the frontend, backend and cache together.",
      },
    ],
    next: [
      "Match the cache time to the link’s expiry. A cached link can currently outlive its expiry date by up to a day.",
      "Add accounts so people can manage their own links.",
    ],
  },
  {
    slug: "spare-parts-store",
    name: "Spare Parts Store",
    summary:
      "An online shop for vehicle parts with a Java Spring Boot API, a React frontend and separate customer and admin access.",
    description:
      "A vehicle spare parts shop built with Java, Spring Boot, Spring Security, JWT, MySQL and React, with role-based access and safe checkout.",
    role: "University full-stack project, built on my own.",
    when: "January 2026",
    highlights: [
      "Checkout either finishes completely or changes nothing",
      "JWT login with admin and customer roles",
      "Deleted products stay in past orders",
    ],
    stack: ["Java", "Spring Boot", "Spring Security", "Hibernate", "MySQL", "React", "Tailwind CSS"],
    code: "https://github.com/Tharindu-Nimsara/spare-parts-ecommerce-springboot-react",
    problem: [
      "A shop has to keep stock, orders and prices consistent, even when something fails halfway through a purchase.",
      "I built the backend in layers (controllers, services and repositories) so that the rules live in one place and the API stays easy to follow.",
    ],
    flowTitle: "What happens at checkout",
    flow: [
      {
        title: "Check who is asking",
        detail: "A filter reads the JWT and sets the user’s role before any controller runs.",
        fallback: "Without a valid token, the cart and checkout are closed.",
      },
      {
        title: "Check and reduce stock",
        detail: "Each item in the cart is compared with the stock that is left.",
        fallback: "If one item is short, the whole order is rolled back and stock is untouched.",
      },
      {
        title: "Record the price paid",
        detail: "The price is copied into the order, so later price changes do not rewrite history.",
      },
      {
        title: "Save the order and empty the cart",
        detail: "Both happen in the same database transaction as the stock update.",
      },
    ],
    decisions: [
      {
        title: "Hide products instead of deleting them",
        detail: "Removing a product marks it inactive. It leaves the shop but stays readable in old orders.",
      },
      {
        title: "Errors in one format",
        detail: "A global handler turns exceptions into the same JSON shape, so the frontend handles them in one way.",
      },
    ],
    next: [
      "Lock stock rows during checkout so two people cannot buy the last item at the same moment.",
      "Store prices as exact decimals and add service tests for checkout.",
    ],
  },
];

export const moreProjects = [
  {
    name: "SLT Data Widget",
    detail: "Windows desktop widget that shows your SLT broadband balance and warns you when it runs low.",
    stack: "Python, Tkinter",
    url: "https://github.com/Tharindu-Nimsara/Data-balance-checker",
    label: "Code",
  },
  {
    name: "ProxyMaze’26 monitor",
    detail: "API that checks proxies on a schedule, raises alerts, and sends them to webhooks, Slack and Discord with retries.",
    stack: "Python, FastAPI",
    url: "https://github.com/Tharindu-Nimsara/proxymaze-cyphersentinels",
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
