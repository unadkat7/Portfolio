export const profile = {
  name: "Jay Unadkat",
  email: "unadkatjay10@gmail.com",
  github: "https://github.com/unadkat7",
  x: "https://x.com/JayUnadkat5",
  linkedin: "https://www.linkedin.com/in/jay-unadkat7/",
  leetcode: "https://leetcode.com/u/JayUnadkat/",
  resume: "/Jay-Unadkat-Resume.pdf",
};

export type Project = {
  slug: "voyagent" | "codestage" | "campusone";
  name: string;
  category: string;
  title: string;
  description: string;
  highlights: string[];
  role: string;
  stack: string[];
  repository: string;
  demo?: string;
  problem: string;
  decisions: { title: string; body: string }[];
  takeaway: string;
  nextStep?: string;
};

export const projects: Project[] = [
  {
    slug: "voyagent",
    name: "VoyAgent",
    category: "AI agents · Full-stack application",
    title: "A travel plan.\nA coordinated effort.",
    description:
      "A trip planner that asks for missing details, coordinates flight, hotel, and itinerary agents, then checks the combined plan against the travel budget before presenting it. The application saves conversations and finished plans for each user.",
    highlights: [
      "Clarification before planning",
      "Parallel specialist agents",
      "Budget review before the final plan",
    ],
    role: "Full-stack development & AI orchestration",
    stack: ["Python", "LangGraph", "FastAPI", "Next.js", "MongoDB"],
    repository: "https://github.com/unadkat7/VoyAgent",
    demo: "https://voy-agent.vercel.app/",
    problem:
      "Planning a trip brings several constraints together: where to go, how to get there, where to stay, and what fits the itinerary. VoyAgent separates these responsibilities into specialized agents, then brings their work back into one response.",
    decisions: [
      {
        title: "Separate the responsibilities",
        body: "A Next.js frontend connects to an Express backend, with a dedicated FastAPI service for the AI workflow. The backend keeps a user's prompt history, forwards the conversation and thread ID to the AI service, and persists completed plans in MongoDB.",
      },
      {
        title: "Coordinate a stateful workflow",
        body: "LangGraph routes requests through supervision, planning, and clarification. Flight, hotel, and itinerary branches run concurrently before critic validation and response composition.",
      },
      {
        title: "Make room for clarification",
        body: "The workflow can ask for missing trip details before planning. Its critic compares selected flights and hotels with the budget; if they do not fit, it returns a clarification request instead of presenting an unchecked plan. SerpAPI supplies travel search results.",
      },
    ],
    takeaway:
      "The interesting engineering is in the coordination: carrying state through specialized agents, validating their output, and connecting the workflow to a usable application.",
  },
  {
    slug: "codestage",
    name: "CodeStage",
    category: "Backend systems · Code evaluation",
    title: "Submit now.\nEvaluate in the background.",
    description:
      "An online coding platform where submissions are saved immediately, queued for background evaluation, and tested through Judge0. It reports verdicts and resource usage, then brings solved problems into a leaderboard.",
    highlights: [
      "Redis-backed submission queue",
      "Visible and hidden test cases",
      "Verdicts, runtime, and leaderboard",
    ],
    role: "Full-stack development",
    stack: ["React", "Node.js", "MongoDB", "Redis", "BullMQ", "Judge0"],
    repository: "https://github.com/unadkat7/CodeStage",
    demo: "https://code-stage.vercel.app/",
    problem:
      "Code execution can take longer than an ordinary API request. CodeStage separates accepting a submission from evaluating it, so the application can queue work and report its progress.",
    decisions: [
      {
        title: "Decouple intake from execution",
        body: "The API stores a pending submission in MongoDB and adds its ID to a BullMQ queue backed by Redis. A worker evaluates queued jobs separately, with retries and exponential backoff for failures.",
      },
      {
        title: "Return useful feedback",
        body: "Judge0 runs code against visible and hidden test cases. The evaluation service compares normalized output and records wrong answers, compilation errors, runtime errors, time limits, and time or memory usage. A leaderboard counts distinct problems solved.",
      },
      {
        title: "Measure submission handling",
        body: "Autocannon was used to load-test 1,000+ simultaneous submission requests, with a reported 100% success rate and zero dropped requests. This measures submission requests; it is not a claim of 1,000 simultaneous code executions.",
      },
    ],
    takeaway:
      "A queue makes intake and execution separate concerns. The project brings that architecture into a complete coding experience, from the editor to test-case feedback.",
  },
  {
    slug: "campusone",
    name: "CampusOne",
    category: "Team project · Campus platform",
    title: "One campus.\nConnected workflows.",
    description:
      "A team-built campus platform connecting student records, classroom activity, coding practice, and placements. I worked on the backend, where role-based routes serve these modules and placement applications can draw on academic profile data.",
    highlights: [
      "ERP and classroom workflows",
      "Placement applications linked to student records",
      "Exploring a future microservices split",
    ],
    role: "Backend development · Team of four",
    stack: ["Node.js", "Express", "MongoDB", "JWT", "Redis", "BullMQ"],
    repository: "https://github.com/unadkat7/CampusOne",
    problem:
      "Academic records, classroom activity, coding practice, and placement applications are related parts of campus life. CampusOne brings these workflows into one role-based platform for students, faculty, and administrators.",
    decisions: [
      {
        title: "A shared application foundation",
        body: "The current repository runs ERP, classroom, CodeStage, and HireSphere routes in one Express API, with shared authentication and MongoDB models. Student, faculty, and administrator roles shape access to campus workflows.",
      },
      {
        title: "Connect placement and student records",
        body: "The placement workflow collects company applications and resumes, enriches applications with ERP student data, and supports spreadsheet exports and bundled resume downloads. Classroom routes handle posts, assignments, submissions, and grading.",
      },
      {
        title: "Keep ownership clear",
        body: "CampusOne is a university team project by Jay, Moksh, Priyanshu, and Durgesh. My contribution was backend development; the platform as a whole represents the team's work.",
      },
    ],
    takeaway:
      "This project connects my interest in backend systems with a familiar domain: the academic and placement workflows of a university.",
    nextStep:
      "I’m exploring how the existing Express modules could be separated into microservices around campus domains. That is an architectural direction in progress; the published repository currently uses one shared API.",
  },
];

export const skills = [
  {
    name: "AI & retrieval",
    detail: "Agent workflows, tools, and document search.",
    items:
      "LangGraph, LangChain, RAG, ChromaDB, BM25, Gemini API, Hugging Face",
  },
  {
    name: "Backend & data",
    detail: "APIs, persistence, and background work.",
    items:
      "Python, FastAPI, Pydantic, Node.js, Express, MongoDB, PostgreSQL, MySQL, SQLite, Redis, BullMQ",
  },
  {
    name: "Web & foundations",
    detail: "Interfaces and the fundamentals underneath.",
    items:
      "React, Next.js, JavaScript, Tailwind CSS, C++, SQL, DSA, OOP, DBMS, Operating Systems, Computer Networks",
  },
  {
    name: "Development tools",
    detail: "Building, testing, and collaborating.",
    items: "Git, GitHub, Postman, Autocannon, VS Code, REST APIs, JWT",
  },
];
