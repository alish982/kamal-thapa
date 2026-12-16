// All website copy lives here. Facts come from Kamal's CV; edit this file to update the site.
export const profile = {
  name: "Kamal Thapa",
  title: "Quality Assurance Engineer",
  location: "Kathmandu, Nepal",
  email: "kamalchhettri07@gmail.com",
  links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/chhettrikamal1818" }],
  // Set NEXT_PUBLIC_SITE_URL when deploying so social previews resolve.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Replace public/images/portrait.jpg with a photograph (4:5) and set this to false.
  portraitIsPlaceholder: true,
} as const;

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const about = {
  lead: "Quality assurance for web and mobile products in streaming, fintech and CRM.",
  body: [
    "Kamal is a manual testing specialist in Kathmandu. He works closely with developers and teammates to deliver high-quality software.",
    "He began as an intern at New IT Venture Corporation in May 2024 and moved into a quality assurance role there in August 2024. He is also completing a BSc in Information Technology, expected March 2027.",
  ],
  interests: ["Streaming", "Fintech", "CRM", "API and database testing", "AI-assisted test design"],
  strengths: ["Communication", "Teamwork", "Collaboration with developers", "Clear test documentation"],
} as const;

export const expertise = [
  {
    name: "Testing craft",
    groups: [
      { label: "Testing", items: ["Functional", "UI", "Smoke", "Sanity", "Regression", "Integration", "Exploratory", "Compatibility"] },
      { label: "Cross-platform", items: ["Web", "Android", "iOS", "Browser and device compatibility"] },
      { label: "Performance", items: ["Apache JMeter", "Load testing"] },
    ],
  },
  {
    name: "Data and interfaces",
    groups: [
      { label: "API", items: ["Postman", "REST API testing", "Request and response validation"] },
      { label: "Database", items: ["SQL", "PostgreSQL", "Data validation", "CRUD operations"] },
      { label: "Programming", items: ["Python"] },
    ],
  },
  {
    name: "Method and tools",
    groups: [
      { label: "Test management", items: ["Test planning", "Scenario design", "Test case writing", "Execution", "Defect tracking"] },
      { label: "Bug tracking", items: ["Jira", "Bug reporting", "Retesting"] },
      { label: "Lifecycle", items: ["Agile", "Scrum", "Sprint testing", "SDLC and STLC"] },
      { label: "Documentation", items: ["Test plans", "Scenarios", "Test cases", "Reports", "Evidence"] },
      { label: "AI tools", items: ["ChatGPT", "Claude", "AI-assisted test case generation", "Prompt engineering"] },
    ],
  },
] as const;

export interface Project {
  name: string;
  summary: string;
  contribution: readonly string[];
  tools: readonly string[];
  links: readonly { label: string; href: string }[];
  image: { src: string; alt: string; width: number; height: number };
}

const landscape = { width: 1600, height: 1200 };
const portrait = { width: 1200, height: 1500 };

export const projects: readonly Project[] = [
  {
    name: "Respect Payment System",
    summary: "A money transfer service, with transfers from Japanese yen to Nepalese rupees.",
    contribution: [
      "Tested JPY to NPR transfers, exchange rates, service charges and MUFG Bank integration.",
      "Verified individual and company profiles, including KYC and document submission.",
      "Covered authentication, dashboard, UI and regression testing on Android and iOS.",
    ],
    tools: ["Postman", "Jira", "Android", "iOS"],
    links: [{ label: "App Store", href: "https://apps.apple.com/np/app/rps-remit/id6456794765" }],
    image: { src: "/images/payment.jpg", alt: "Illustration: a yen coin and a rupee coin joined by a stitched arc", ...landscape },
  },
  {
    name: "DARTSLIVE TV",
    summary: "Live and on-demand darts broadcasting.",
    contribution: [
      "Designed and ran scenarios for live events, multi-live events and machine management.",
      "Tested streaming workflows, including OBS integration and stream initiation.",
      "Validated Japan player data and API responses, and performed database testing.",
    ],
    tools: ["API testing", "OBS", "Jira", "Web", "Android", "iOS"],
    links: [
      { label: "Website", href: "https://dartslive.tv/" },
      { label: "App Store", href: "https://apps.apple.com/np/app/dartslive-tv/id1666144058" },
    ],
    image: { src: "/images/darts.jpg", alt: "Illustration: a dartboard with a single dart", ...portrait },
  },
  {
    name: "World TV GO",
    summary: "Internet television with live channels and catch-up viewing.",
    contribution: [
      "Tested live streaming workflows and stream initiation.",
      "Covered functional, UI and regression testing on web, Android and iOS.",
      "Performed API and database testing, and tracked fixes in Jira.",
    ],
    tools: ["API testing", "Jira", "Web", "Android", "iOS"],
    links: [
      { label: "Website", href: "https://worldtvgo.com/" },
      { label: "App Store", href: "https://apps.apple.com/np/app/world-tv-go/id1343044870" },
    ],
    image: { src: "/images/worldtv.jpg", alt: "Illustration: a screen and a globe", ...portrait },
  },
  {
    name: "NITV Telecom",
    summary: "A telecom service with subscription plans and verified customer profiles.",
    contribution: [
      "Validated web application features against business requirements.",
      "Tested email and mobile sign-in, registration, KYC and document submission.",
      "Checked plan selection, ran API tests and reported bugs in Jira.",
    ],
    tools: ["Postman", "Jira", "Web"],
    links: [{ label: "App Store", href: "https://apps.apple.com/np/app/nitv-telecom/id6751191594" }],
    image: { src: "/images/telecom.jpg", alt: "Illustration: a stitched SIM card", ...landscape },
  },
];

export const experience = [
  {
    period: "August 2024 to present",
    role: "Quality Assurance",
    company: "New IT Venture Corporation",
    place: "Kathmandu, Nepal",
    points: [
      "Test payment and live streaming products across web, Android and iOS.",
      "Write and execute test cases and scenarios for Respect Payment System, DARTSLIVE TV and World TV GO.",
      "Validate APIs and data, report defects in Jira and verify fixes.",
    ],
  },
  {
    period: "May 2024 to August 2024",
    role: "Intern",
    company: "New IT Venture Corporation",
    place: "Kathmandu, Nepal",
    points: [
      "Prepared and executed test cases for the NITV Telecom web application.",
      "Tested login, registration, profile creation, KYC and subscription plans.",
      "Performed API, regression and UI testing.",
    ],
  },
] as const;

export const education = {
  degree: "Bachelor of Science, Information Technology",
  school: "Techspire College, Kathmandu",
  date: "Expected March 2027",
} as const;
