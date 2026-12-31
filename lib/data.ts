export type Shot = {
  src: string;
  width: number;
  height: number;
  caption: string;
};

export type Project = {
  slug: string;
  name: string;
  kind: "client" | "personal";
  status: string;
  summary: string;
  problem: string;
  built: string[];
  stack: string[];
  github?: string;
  live?: string;
  /** Case study details, shown on the project page. */
  role?: string;
  challenge?: { title: string; body: string };
  current?: string;
  /** Which screenshot to show on the home page (defaults to the first). */
  coverIndex?: number;
  shots: Shot[];
};

export const profile = {
  name: "Brian Dela Dogbe",
  role: "Full-stack developer",
  location: "Tema, Ghana",
  email: "dogbebrian1@gmail.com",
  phoneDisplay: "+233 54 545 0878",
  whatsapp: "https://wa.me/233545450878",
  linkedin: "https://www.linkedin.com/in/briandogbe/",
  github: "https://github.com/BrianDogbe",
  cv: "/Brian-Dela-Dogbe-CV.pdf",
  availability:
    "I'm looking for a remote developer role with a team anywhere in the world, and I take on freelance projects.",
  timezone: "Based in Ghana (GMT, UTC+0), with flexible working hours.",
};

const shot = (
  slug: string,
  file: string,
  width: number,
  height: number,
  caption: string,
): Shot => ({ src: `/projects/${slug}/${file}`, width, height, caption });

export const projects: Project[] = [
  {
    slug: "bite-and-sips",
    name: "Nenase Bites & Sips",
    kind: "client",
    status: "Client project, in progress",
    summary:
      "An ordering website and admin dashboard for a restaurant in Tema. Customers build their order on the menu, send it on WhatsApp and pay by Mobile Money, and staff run the orders from the admin.",
    problem:
      "Customers already ordered through WhatsApp chats and delivery apps. The restaurant wanted its own menu that customers could order from directly, with orders, prices and stock tracked in one place, while keeping WhatsApp.",
    built: [
      "Menu with sections, photos and \"Sold out today\", a search that forgives spelling mistakes, and dishes with several options in any mix",
      "Orders saved first with a number like BS-1001, then sent on WhatsApp with prices set by the database",
      "Pay first by Mobile Money: the kitchen starts once the payment arrives, and staff record it in the admin",
      "Installs on a phone's home screen like an app, with a page for when the customer is offline",
      "New-order alerts for staff with a chime and phone notifications, even when the admin is closed",
      "Opening hours, closed days and a pause switch, checked by the database, plus limits that stop floods of fake orders",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Zod", "Web Push"],
    role: "Sole developer: I designed the site, built the menu and the admin dashboard, wrote the database and deployed it.",
    challenge: {
      title: "Keeping prices and stock honest",
      body: "Anyone can change the price of a dish in their own browser before checking out, and two customers can try to buy the last portion at the same moment. So the browser only sends which dishes and how many. A single database function checks that the kitchen is open, looks up every price itself, locks each item's stock while it counts, and saves the whole order in one step or not at all. The server also allows at most 3 orders from one phone number in 10 minutes and 40 orders in total in 5 minutes, so fake orders can't use up the stock.",
    },
    current: "Deployed for the client to review. It hasn't launched to customers yet.",
    shots: [
      shot("bite-and-sips", "1-home.webp", 1600, 755, "Home page"),
      shot("bite-and-sips", "2-menu.webp", 1600, 750, "Menu with sections, search and the four ordering steps"),
      shot("bite-and-sips", "3-dish-page.webp", 1600, 754, "Dish page where customers choose how many of each option"),
      shot("bite-and-sips", "4-admin-dashboard-dark.webp", 1600, 694, "Admin dashboard in dark theme, with sales figures blurred"),
    ],
  },
  {
    slug: "classy-luxe",
    name: "Classy Luxe",
    kind: "client",
    status: "Client project, deployed for client review",
    summary:
      "An online store and admin dashboard for a fragrance retailer in Accra, replacing a static one-page website.",
    problem:
      "The retailer only had a static one-page website, with no product catalogue, stock or order management. They needed a real online store that their own staff could run.",
    built: [
      "Product pages with sizes, live stock and verified-buyer reviews",
      "Checkout by WhatsApp, so customers can order the way they already shop",
      "Admin dashboard for orders, inventory and products, with staff, manager and owner roles",
      "Light and dark themes in the admin, and a My account page where each admin can change their name, email and password",
      "Security built into the database with row-level security and server-checked prices",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
    role: "Sole developer: I designed the store and the admin, built both, wrote the database and deployed it.",
    challenge: {
      title: "Three kinds of staff, one admin",
      body: "The owner, managers and staff need different powers, and hiding buttons in the admin doesn't stop anyone. So the rules live in the database. Only managers and the owner can change products, prices and delivery fees. Staff can change stock only through a function that records every change. Only the owner can manage the team, and a database rule stops anyone removing or demoting the last active owner, so the business can never lock itself out of its own store.",
    },
    current: "Deployed for the client to review.",
    coverIndex: 7,
    shots: [
      shot("classy-luxe", "1-home.webp", 1600, 747, "Home page"),
      shot("classy-luxe", "2-collections.webp", 1600, 746, "Collections"),
      shot("classy-luxe", "3-bestsellers.webp", 1600, 746, "Bestsellers"),
      shot("classy-luxe", "4-shop.webp", 1600, 744, "Shop with filters"),
      shot("classy-luxe", "5-product-page.webp", 1600, 740, "Product page"),
      shot("classy-luxe", "6-why-classy-luxe.webp", 1600, 746, "Why Classy Luxe"),
      shot("classy-luxe", "7-admin-products.webp", 1600, 749, "Admin: products"),
      shot("classy-luxe", "8-admin-dashboard-dark.webp", 1600, 746, "Admin dashboard in dark theme"),
    ],
  },
  {
    slug: "skoolsync",
    name: "SkoolSync",
    kind: "client",
    status: "Client project, in progress",
    summary:
      "School management for senior high schools in Ghana: students, scores, attendance, report cards, fees and timetables, with WASSCE grading.",
    problem:
      "Many schools share one platform, so each school's records must stay private from every other school, and each staff member should only see what their role allows.",
    built: [
      "Students, assessments, attendance, report cards, league tables, fees and timetables",
      "WASSCE grading from A1 to F9",
      "Many schools on one platform, with each school's data kept separate by the database",
      "Join codes, admin approval and role permissions",
      "42 automated tests that prove each role can only reach the data it should",
    ],
    stack: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL", "Tailwind CSS"],
    role: "Sole developer: I designed the app, built the interface, wrote the database and its security rules, and wrote the permission tests.",
    challenge: {
      title: "Many schools, one database",
      body: "Every school's students, marks and fees sit in the same database, so one mistake could show a school another school's records. The database rules check which school the signed-in person belongs to before returning any row. New staff join with their school's code and can't see any students until an admin approves them. Then 42 automated checks try to break these rules, for example a teacher promoting themselves or one school editing another's students, and fail loudly if any of them gets through.",
    },
    current: "Still being built, and not deployed yet.",
    shots: [
      shot("skoolsync", "1-overview.webp", 1600, 745, "School overview"),
      shot("skoolsync", "2-students.webp", 1600, 747, "Students"),
      shot("skoolsync", "3-attendance-dark.webp", 1600, 749, "Attendance in dark theme"),
      shot("skoolsync", "4-finance-dark.webp", 1600, 747, "Fees and finance in dark theme"),
      shot("skoolsync", "5-settings.webp", 1600, 747, "School settings"),
    ],
  },
  {
    slug: "educore",
    name: "EduCore",
    kind: "personal",
    status: "Personal project, in progress",
    summary:
      "One school management platform for basic schools, high schools and universities that adapts its structure and wording to each type of institution.",
    problem:
      "A primary school, a senior high school and a university organise themselves very differently. Most systems are built for one of them. EduCore uses configuration, not separate code, to serve all three.",
    built: [
      "Students, staff, timetables, exams, results, fees, library and transport",
      "Wording and structure that change per institution (classes and forms, or faculties and semesters)",
      "A step-by-step wizard to register a new institution",
      "Light and dark themes, and right-to-left layout support",
      "Interface complete on realistic sample data; the backend is the next phase",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    github: "https://github.com/BrianDogbe/educore",
    shots: [
      shot("educore", "1-landing.webp", 1600, 840, "Landing page"),
      shot("educore", "2-dashboard-secondary.webp", 1600, 700, "Dashboard for a senior high school"),
      shot("educore", "3-register-wizard.webp", 1406, 897, "Institution registration wizard"),
      shot("educore", "4-courses-university.webp", 1600, 693, "Courses for a university"),
      shot("educore", "5-examinations-university.webp", 1600, 692, "Examinations for a university"),
      shot("educore", "6-sections-basic-school.webp", 1600, 695, "Sections for a basic school"),
    ],
  },
  {
    slug: "cfo-dashboard",
    name: "CFO Dashboard",
    kind: "personal",
    status: "Personal project",
    summary:
      "A finance dashboard for a chief financial officer: revenue, expenses, cash flow, budget against actual, and alerts across 8 views.",
    problem:
      "Finance leads need to spot problems fast. The dashboard puts the key numbers and the gaps between budget and actual spending where they can be read at a glance.",
    built: [
      "Eight views covering revenue, expenses, cash flow, budget against actual and alerts",
      "Interactive charts built with Recharts",
      "Light and dark themes",
    ],
    stack: ["React", "TypeScript", "Vite", "Recharts", "Tailwind CSS", "shadcn/ui"],
    github: "https://github.com/BrianDogbe/cfo-dashboard",
    shots: [
      shot("cfo-dashboard", "1-overview-dark.webp", 1600, 746, "Overview in dark theme"),
      shot("cfo-dashboard", "2-revenue.webp", 1600, 749, "Revenue"),
      shot("cfo-dashboard", "3-budget.webp", 1600, 747, "Budget against actual"),
      shot("cfo-dashboard", "4-expenses-dark.webp", 1600, 745, "Expenses in dark theme"),
      shot("cfo-dashboard", "5-analytics.webp", 1600, 745, "Analytics"),
    ],
  },
];

export type Principle = {
  title: string;
  body: string;
  seenIn: string[];
};

export const principles: Principle[] = [
  {
    title: "Built for the phones people actually use",
    body: "Many of my users are on budget phones and slow mobile data. I keep pages light, test on small screens and avoid heavy libraries.",
    seenIn: ["bite-and-sips", "classy-luxe"],
  },
  {
    title: "Security in the database, not just the screen",
    body: "Hiding a button doesn't stop someone from reading data. The database itself decides who can see and change each row, and prices and permissions are checked on the server.",
    seenIn: ["skoolsync", "classy-luxe"],
  },
  {
    title: "Tested where mistakes are expensive",
    body: "Permissions and grading rules get automated tests, so a later change can't quietly break them.",
    seenIn: ["skoolsync"],
  },
];

/** Real code and test names from the SkoolSync repository (supabase/schema.sql and supabase/tests/permissions.sql). */
export const evidence = {
  project: "skoolsync",
  policyCaption: "A SkoolSync rule: who can see staff profiles",
  policy: `create policy "see self, school admins see staff"
  on public.profiles
  for select using (
    id = (select auth.uid())
    or (
      school_id = (select public.my_school_id())
      and (select public.is_admin())
    )
    or (select public.is_platform_admin())
  );`,
  testsCaption: "A few of the 42 permission checks that run against it",
  tests: [
    "a school must not be able to edit another school's students",
    "a pending teacher must not see any students",
    "a teacher must not be able to promote themselves",
    "a mark above the assessment total must be refused",
    "a student with fee payments must not be deletable",
  ],
};

export const experience = [
  {
    role: "Freelance full-stack developer",
    org: "Self-employed, remote",
    dates: "Jun 2026 – present",
    points: [
      "Building Nenase Bites & Sips, a restaurant ordering website with WhatsApp ordering, Mobile Money pay-first and an admin dashboard for orders, stock and opening hours",
      "Built Classy Luxe, an online store and admin dashboard for a fragrance retailer in Accra",
      "Building SkoolSync, a multi-school management platform for senior high schools",
    ],
  },
  {
    role: "Software engineering intern",
    org: "Everything Technologies, Tema",
    dates: "Sep – Oct 2026",
    points: [
      "Built front-end features and product pages for a business management platform with Next.js, React, TypeScript and Tailwind CSS",
      "Redesigned and restructured a client's business website, refined with the lead front-end engineer",
      "Worked in a team workflow with feature branches, pull requests and code review",
      "Focused on responsive layouts, so pages worked well on phones as well as desktops",
    ],
  },
];

export const education = {
  degree: "BSc Software Engineering",
  school: "Ghana Communication Technology University (GCTU), Accra",
  dates: "Jan 2025 – Sep 2028 (expected)",
  note: "Coursework includes data structures and algorithms, database management systems, and systems analysis and design.",
};

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "SQL", "HTML", "CSS"] },
  { group: "Front end", items: ["React", "Next.js", "Vite", "Tailwind CSS", "shadcn/ui", "Recharts"] },
  {
    group: "Back end and data",
    items: ["Node.js", "Express", "REST APIs", "PostgreSQL", "Supabase", "Firebase"],
  },
  { group: "Mobile", items: ["React Native (Expo)"] },
  { group: "Payments", items: ["Mobile Money (MoMo) payment tracking"] },
  { group: "Tools", items: ["Git", "GitHub", "Vercel", "Docker", "Figma", "VS Code"] },
];

/** Background photo for the contact panel (Unsplash License, free to use). */
export const contactPhoto = {
  src: "https://images.unsplash.com/photo-1559842135-8d5e4214ae77?auto=format&fit=crop&w=2000&q=70",
  credit: "Aristo Rinjuang",
  creditUrl: "https://unsplash.com/photos/turned-on-laptop-7lJ7BwCG2Vw",
};

export const services = [
  {
    title: "Business websites",
    body: "Fast, mobile-friendly sites for shops, restaurants and services, easy for you to update.",
  },
  {
    title: "Online stores",
    body: "Product pages, stock, orders and an admin dashboard, with WhatsApp checkout and MoMo payment tracking.",
  },
  {
    title: "Web apps and dashboards",
    body: "Custom systems for schools, operations and finance, with secure logins and roles.",
  },
  {
    title: "Portfolio websites",
    body: "Clean personal sites for students and professionals to show their work.",
  },
];
