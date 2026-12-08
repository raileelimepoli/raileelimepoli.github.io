export const categories = [
  "All",
  "Web & Mobile",
  "IoT & Hardware",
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
    visual: "store",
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
    visual: "receipt",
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
    id: "library-noise",
    number: "03",
    title: "Smart Library Noise Manager",
    subtitle: "Embedded systems project",
    category: "IoT & Hardware",
    type: "Academic project · PEMBEDS",
    visual: "hardware",
    description:
      "An Arduino Uno R4 WiFi project focused on monitoring noise in a library environment.",
    tags: ["Arduino Uno R4 WiFi", "Arduino C/C++"],
    details:
      "An embedded systems project completed as part of PEMBEDS coursework.",
    features: [],
    links: [],
    summaryOnly: true,
  },
  {
    id: "air-quality",
    number: "04",
    title: "Indoor Air Quality Research",
    subtitle: "Comparative particulate matter study",
    category: "Data & Research",
    type: "Academic research · QUAMET",
    visual: "research",
    description:
      "A comparison of particulate matter measurements from IoT sensors in the library and cafeteria.",
    tags: ["Quantitative Research", "Data Analysis", "IoT"],
    details:
      "A QUAMET coursework study comparing particulate matter readings across two indoor environments.",
    features: [],
    links: [],
    summaryOnly: true,
  },
];
export const coursework = [
  {
    id: "traffic",
    title: "Traffic Queue Counter",
    subject: "PEMBEDS",
    category: "IoT & Hardware",
    description:
      "Arduino Uno R4 WiFi coursework involving traffic queue counting.",
    tags: ["Arduino C/C++"],
  },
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
