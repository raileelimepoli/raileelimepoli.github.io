export const categories = [
  "All",
  "Web & Mobile",
  "Data & Research",
  "Cloud & Networking",
];

export const projects = [
  {
    id: "tindatrack",
    number: "01",
    title: "TindaTrack",
    subtitle: "Store management web app",
    category: "Web & Mobile",
    type: "Individual rebuild · WEBPROG",
    screenshots: [
      {
        id: "dashboard",
        src: "/images/tindatrack-dashboard.png",
        label: "Dashboard",
        alt: "TindaTrack dashboard with sample store metrics and quick actions",
        width: 1440,
        height: 1142,
      },
      {
        id: "inventory",
        src: "/images/tindatrack-inventory.png",
        label: "Inventory",
        alt: "TindaTrack inventory with product cards, search and stock filters",
        width: 1440,
        height: 900,
      },
      {
        id: "pos",
        src: "/images/tindatrack-pos.png",
        label: "Point of sale",
        alt: "TindaTrack point of sale with sample products, cart and payment options",
        width: 1440,
        height: 1334,
      },
    ],
    description:
      "A store management interface that brings inventory, sales and customer credit into a connected workflow.",
    tags: ["React", "Vite", "Tailwind CSS", "JavaScript"],
    details:
      "The React edition builds on a collaborative USERDES usability prototype and a subsequent individual Bootstrap adaptation. The React implementation connects the dashboard, inventory, point of sale, receipts and customer credit.",
    features: [
      "Responsive layout and theme switching",
      "Connected store workflows",
      "Client-side data persistence",
    ],
    timeline: [
      {
        title: "USERDES prototype",
        text: "Collaborative usability prototype developed for USERDES.",
        link: "https://raileepolicarpio.github.io/tindatrack-usability-prototype-revised/",
      },
      {
        title: "Bootstrap edition",
        text: "Individual WEBPROG adaptation using Bootstrap and JavaScript.",
      },
      {
        title: "React edition",
        text: "Individual WEBPROG rebuild using reusable components and state.",
      },
    ],
    links: [
      {
        label: "React repository",
        url: "https://github.com/raileelimepoli/tindatrack-react",
      },
      {
        label: "USERDES prototype",
        url: "https://raileepolicarpio.github.io/tindatrack-usability-prototype-revised/",
      },
    ],
  },
  {
    id: "sukli",
    number: "02",
    title: "Sukli",
    subtitle: "Daily expense tracker",
    category: "Web & Mobile",
    type: "Individual web app · WEBPROG",
    screenshots: [
      {
        id: "desktop",
        src: "/images/sukli-desktop.png",
        label: "Desktop",
        alt: "Sukli expense tracker showing sample expenses, a receipt and spending breakdown",
        width: 1440,
        height: 1000,
      },
      {
        id: "mobile",
        src: "/images/sukli-mobile.png",
        label: "Mobile",
        alt: "Sukli expense tracker in a narrow mobile layout",
        width: 390,
        height: 1590,
      },
    ],
    description:
      "A small expense tracker with a receipt-inspired interface, built around JavaScript array methods and DOM interactions.",
    tags: ["HTML", "CSS", "JavaScript"],
    details:
      "Created for WEBPROG Activity 5 to practice functions, destructuring and array methods. The app allows users to add, filter and remove expenses while displaying a running total and spending breakdown.",
    features: [
      "Expense form validation",
      "Category filtering",
      "Dynamic expense totals",
    ],
    links: [],
  },
  {
    id: "air-quality",
    number: "03",
    title: "Indoor Air Quality Research",
    subtitle: "Comparative particulate matter study",
    category: "Data & Research",
    type: "Group leader · QUAMET 1 · 2026",
    visual: "research",
    description:
      "Led a group research project comparing particulate matter in a campus library and cafeteria using historical IoT sensor readings.",
    tags: [
      "Quantitative Research",
      "Data Analysis",
      "Python",
      "IoT Sensor Data",
      "CSV",
    ],
    details:
      "A Comparative Analysis of Particulate Matter Concentrations in the Cafeteria and Library of Asia Pacific College was our QUAMET 1 research project. We used secondary, time-stamped sensor records to compare PM1, PM2.5 and PM10 across two indoor environments. As group leader, I also presented our results, discussion, conclusion and recommendations at the final defense.",
    features: [
      "Group leadership and research presentation",
      "Team-based data preparation and analysis using Python",
      "Descriptive statistics, Shapiro-Wilk and Mann-Whitney U tests",
      "Comparison of baseline concentrations and time-of-day patterns",
    ],
    links: [],
  },
];
export const coursework = [
  {
    id: "azure",
    title: "Azure Cloud Computing",
    subject: "CLOUDCOMP",
    category: "Cloud & Networking",
    description:
      "Hands-on exercises with Azure cloud services, virtual machines and servers.",
    tags: ["Microsoft Azure"],
  },
  {
    id: "flutter",
    title: "Flutter Exercises",
    subject: "MOBPROG",
    category: "Web & Mobile",
    description:
      "Practicing mobile application fundamentals through classroom exercises.",
    tags: ["Flutter", "Dart"],
  },
  {
    id: "network",
    title: "Networking Labs",
    subject: "DNETCOM",
    category: "Cloud & Networking",
    description: "Computer networking activities using simulated networks.",
    tags: ["Cisco Packet Tracer"],
  },
  {
    id: "database",
    title: "Database Fundamentals",
    subject: "DATAMA 1 & 2",
    category: "Data & Research",
    description: "Foundational database coursework and continuing study.",
    tags: ["SQL", "Databases"],
  },
];
