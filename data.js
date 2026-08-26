// ============================================================
// Salem EduTech — 12-Month Term Planner
// Roadmap data. Edit this file to change dates or content —
// nothing else in the app needs to change.
// ============================================================

const PHASES = [
  { id: "foundation", label: "Foundation",        months: [1, 2],     color: "#4F6D8C", tick: "#7C9BB8" },
  { id: "mvp",         label: "MVP & Audience",    months: [3, 4],     color: "#3F8F86", tick: "#6BB6AC" },
  { id: "launch",      label: "Launch & Revenue",  months: [5, 6],     color: "#C98A2E", tick: "#E3A94F" },
  { id: "expansion",   label: "Expansion",         months: [7, 8, 9],  color: "#BD5A3A", tick: "#DD8362" },
  { id: "scale",       label: "Scale & Investment",months: [10, 11, 12], color: "#6B4E8C", tick: "#9578B6" },
];

function phaseForMonth(m) {
  return PHASES.find(p => p.months.includes(m));
}

const TEAM = [
  {
    role: "Person 1",
    title: "Operations & Education Lead",
    duties: ["Student research", "Academic & admission info", "School partnerships", "Tutorials & mentorship", "Quality control", "Roadmap management"],
  },
  {
    role: "Person 2",
    title: "Technology & Product Lead",
    duties: ["Website & platform", "Database", "AI features", "Calculators & tools", "Student dashboard", "Analytics"],
  },
  {
    role: "Person 3",
    title: "Media, Marketing & Growth Lead",
    duties: ["Social media & content", "Graphics & video", "Community management", "WhatsApp & campaigns", "Student acquisition", "Brand awareness"],
  },
];

// Roadmap start date — the first day of Week 1.
const ROADMAP_START = new Date(2026, 7, 25); // Aug 25, 2026 (month is 0-indexed)

const MONTHS = [
  {
    m: 1, title: "Define Salem EduTech",
    goal: "Stop being an idea and become a clearly defined organisation.",
    target: "Be able to explain Salem EduTech in 30 seconds.",
    weeks: [
      { w: 1, focus: "Define the problem", detail: "Research target students (O'Level → JAMB → Admission → University). Map what students and parents struggle with, what they pay for, and what competitors do badly.", deliverable: "Target audience, top 10 student problems, competitor list, unique value proposition" },
      { w: 2, focus: "Define the first product (MVP)", detail: "Choose the MVP: admission info, JAMB/WAEC/NECO updates, school info, past questions, aggregate calculator, tutorials, blog, WhatsApp community, basic AI assistant. Everything else comes later.", deliverable: "Locked MVP feature list" },
      { w: 3, focus: "Business model", detail: "Decide exactly how money will come in. Choose only 1–2 initial revenue streams, e.g. free information → build audience → paid bootcamp/tutorials.", deliverable: "1–2 revenue streams selected" },
      { w: 4, focus: "Brand + systems", detail: "Create logo/brand guidelines, mission, vision, values, official email, socials, WhatsApp community, content calendar, Drive, project management and team communication systems.", deliverable: "Brand kit + working team systems" },
    ],
  },
  {
    m: 2, title: "Build the Foundation",
    goal: "Build the minimum technology and content infrastructure.",
    target: "Working internal MVP, even if only 50–60% polished.",
    weeks: [
      { w: 5, focus: "Website structure", detail: "Build Home, About, Blog, Admission, Schools, Scholarships, Tutorials, Resources, Contact. Don't aim for perfect yet.", deliverable: "Site skeleton live" },
      { w: 6, focus: "Information database", detail: "Build the Universities, Exams, and Scholarships tables — school/course/requirements, exam dates/deadlines, scholarship eligibility. This becomes one of Salem's biggest long-term assets.", deliverable: "Core information database" },
      { w: 7, focus: "Content library", detail: "Produce a starting library: 10 blog articles, 10 short videos, 5 admission guides, 5 educational graphics, 1 free student guide.", deliverable: "First content library" },
      { w: 8, focus: "First platform features", detail: "Ship v1 of the aggregate calculator, past-question section, student registration, WhatsApp community and newsletter/email capture.", deliverable: "Core features live" },
    ],
  },
  {
    m: 3, title: "Build the Audience",
    goal: "Stop thinking only about the platform — go get students.",
    target: "First real student community formed.",
    weeks: [
      { w: 9, focus: "Start publishing consistently", detail: "Run the weekly content system: Mon admission info, Tue tutorials, Wed student problem/solution, Thu career/skill content, Fri opportunities, Sat student stories, Sun review.", deliverable: "5–7 posts/week, 2 videos, 1 blog" },
      { w: 10, focus: "First student survey", detail: "Survey 100 students on their biggest academic problems, information gaps, willingness to pay, desired skills, and preferred learning format.", deliverable: "100 student responses" },
      { w: 11, focus: "WhatsApp community", detail: "Grow to 100–200 members with real activity: daily question, admission updates, study tips, opportunities, weekly discussion, polls.", deliverable: "Active 100–200 member community" },
      { w: 12, focus: "Analyze everything", detail: "Review website visitors, social followers, WhatsApp members, content engagement, and the most requested information/resources.", deliverable: "Month 3 analytics review" },
    ],
  },
  {
    m: 4, title: "First Programme",
    goal: "Turn the bootcamp idea into a real, running programme.",
    target: "First cohort completed with proof of impact.",
    weeks: [
      { w: 13, focus: "Design curriculum", detail: "Design the University Readiness Programme: understanding university, choosing a course, admission process, study skills, digital skills, financial awareness, career & personal development.", deliverable: "Curriculum outline" },
      { w: 14, focus: "Build programme assets", detail: "Create registration page, flyer, payment system, course materials, and WhatsApp group for the cohort.", deliverable: "Programme ready to sell" },
      { w: 15, focus: "Marketing", detail: "Contact secondary schools, student communities, churches, youth organisations, and student influencers.", deliverable: "Outreach to enrolment channels" },
      { w: 16, focus: "Run the first cohort", detail: "The goal isn't profit — it's proof. Collect testimonials, feedback, student results, photos/video and case studies.", deliverable: "Testimonials & case studies" },
    ],
  },
  {
    m: 5, title: "Monetization",
    goal: "Find out what students will actually pay Salem EduTech for.",
    target: "First 10–50 paying customers.",
    weeks: [
      { w: 17, focus: "Test: Free information", detail: "Confirm the free layer is strong enough to build trust and an audience before asking anyone to pay.", deliverable: "Free tier validated" },
      { w: 18, focus: "Test: Paid tutorial", detail: "Launch a single paid tutorial offer and measure conversion from the free audience.", deliverable: "Paid tutorial live" },
      { w: 19, focus: "Test: Paid bootcamp", detail: "Offer a paid bootcamp/digital resource and compare demand against the tutorial.", deliverable: "Second paid offer tested" },
      { w: 20, focus: "Revenue traction", detail: "Don't launch all five products at once — pick what's working. 10–50 paying customers matters more than 10,000 free followers.", deliverable: "10–50 paying customers" },
    ],
  },
  {
    m: 6, title: "Improve the Product",
    goal: "Use six months of data to focus resources on what students actually use.",
    target: "Working platform, active community, first paying students, clear business model.",
    weeks: [
      { w: 21, focus: "Analyze usage", detail: "Find out what students actually use — likely admission updates, the calculator, past questions, tutorials, WhatsApp updates.", deliverable: "Usage analysis" },
      { w: 22, focus: "Feature refinement", detail: "Double down on the highest-usage features; quietly deprioritise the rest.", deliverable: "Refined feature set" },
      { w: 23, focus: "User feedback loop", detail: "Set up a lightweight, repeatable way to keep collecting and acting on student feedback.", deliverable: "Feedback loop in place" },
      { w: 24, focus: "Metrics review", detail: "Confirm Salem EduTech now behaves like a real early-stage startup, not just an idea.", deliverable: "Month 6 metrics reviewed" },
    ],
  },
  {
    m: 7, title: "School Partnerships",
    goal: "Start approaching institutions with a clear offer.",
    target: "First institutional partnerships signed.",
    weeks: [
      { w: 25, focus: "Partnership research", detail: "Build a target list: secondary schools, tutorial centres, churches, youth organisations, educational organisations.", deliverable: "Target partner list" },
      { w: 26, focus: "Outreach begins", detail: "Start 5 real partnership conversations with a clear pitch: admission information, resources, career guidance, digital skills.", deliverable: "5 partnership conversations" },
      { w: 27, focus: "Value proposition", detail: "Package the partnership offer into a simple, repeatable proposal institutions can say yes to quickly.", deliverable: "Partnership proposal doc" },
      { w: 28, focus: "First deals", detail: "Close 1–2 actual partnerships.", deliverable: "1–2 confirmed partnerships" },
    ],
  },
  {
    m: 8, title: "Skills Programmes",
    goal: "Launch one focused skills programme using your existing tech strength.",
    target: "Skills programme launched with a first cohort enrolled.",
    weeks: [
      { w: 29, focus: "Skills research", detail: "Look at demand across web development, AI, graphic design, digital marketing, data analysis, communication, entrepreneurship.", deliverable: "Demand analysis" },
      { w: 30, focus: "Curriculum creation", detail: "Design just one skills course — resist the urge to launch several at once.", deliverable: "First skills curriculum" },
      { w: 31, focus: "Marketing skills", detail: "Run a focused recruitment campaign for the single skills programme.", deliverable: "Enrolment campaign live" },
      { w: 32, focus: "First cohort", detail: "Enrol and run the first skills cohort.", deliverable: "Students enrolled" },
    ],
  },
  {
    m: 9, title: "AI + Personalization",
    goal: "Introduce the AI layer as a real differentiator.",
    target: "AI student assistant live on the platform.",
    weeks: [
      { w: 33, focus: "AI planning", detail: "Define what the Salem AI Student Assistant should answer — course requirements, JAMB subject combinations, study timetables, scholarship matching.", deliverable: "AI assistant requirements" },
      { w: 34, focus: "Development", detail: "Build the first working version of the assistant.", deliverable: "Basic AI features built" },
      { w: 35, focus: "Testing", detail: "Put it in front of real students and gather feedback on accuracy and usefulness.", deliverable: "Student-tested AI feature" },
      { w: 36, focus: "Launch", detail: "Ship the AI assistant to the whole platform.", deliverable: "AI assistant live" },
    ],
  },
  {
    m: 10, title: "Student Ecosystem",
    goal: "Extend into the wider vision — without personally providing everything.",
    target: "First ecosystem services live via partners.",
    weeks: [
      { w: 37, focus: "Partner identification", detail: "Identify accommodation providers, laptop/gadget vendors, and training companies who could plug into Salem EduTech.", deliverable: "Partner shortlist" },
      { w: 38, focus: "Integration planning", detail: "Work out the connector model: partner → Salem EduTech → student.", deliverable: "Partner agreements drafted" },
      { w: 39, focus: "Launch first services", detail: "Go live with the first student-facing ecosystem services.", deliverable: "First services live" },
      { w: 40, focus: "Connector strategy", detail: "Confirm Salem EduTech's role as the trusted connector, not the sole provider.", deliverable: "Connector positioning confirmed" },
    ],
  },
  {
    m: 11, title: "Investment Preparation",
    goal: "Know your numbers and prepare to raise.",
    target: "Investment-ready package complete.",
    weeks: [
      { w: 41, focus: "Data compilation", detail: "Pull together user, business, growth and impact metrics across the full 11 months.", deliverable: "Full metrics dataset" },
      { w: 42, focus: "Pitch deck", detail: "Build the investor-facing pitch deck.", deliverable: "Pitch deck ready" },
      { w: 43, focus: "Business plan", detail: "Write the business plan and financial projections.", deliverable: "Business plan + financials" },
      { w: 44, focus: "Traction report", detail: "Turn 11 months of data into a clear story of growth and impact.", deliverable: "Traction report" },
    ],
  },
  {
    m: 12, title: "Scale",
    goal: "Decide where Salem EduTech goes next, backed by a year of real data.",
    target: "Clear, evidence-based scaling direction chosen.",
    weeks: [
      { w: 45, focus: "Data analysis", detail: "Review the full 12-month performance across users, revenue, content and partnerships.", deliverable: "12-month performance review" },
      { w: 46, focus: "Strategy decision", detail: "Choose the direction: leading student information platform, education + skills platform, full student ecosystem, or expansion beyond Nigeria.", deliverable: "Scaling direction chosen" },
      { w: 47, focus: "Year 2 planning", detail: "Turn the chosen direction into a first draft of the next 12-month roadmap.", deliverable: "Year 2 roadmap draft" },
      { w: 48, focus: "Investor outreach", detail: "Begin outreach using the pitch deck, business plan and traction report from Month 11.", deliverable: "Fundraising underway" },
    ],
  },
];

// Attach phase + computed start/end dates to every month & week.
(function enrichData() {
  let cursor = new Date(ROADMAP_START);
  MONTHS.forEach(month => {
    month.phase = phaseForMonth(month.m);
    month.start = new Date(cursor);
    month.weeks.forEach(week => {
      week.start = new Date(cursor);
      const end = new Date(cursor);
      end.setDate(end.getDate() + 6);
      week.end = end;
      cursor.setDate(cursor.getDate() + 7);
    });
    month.end = new Date(cursor);
    month.end.setDate(month.end.getDate() - 1);
  });
})();

const DATE_FMT = { month: "short", day: "numeric", year: "numeric" };
function fmtDate(d) { return d.toLocaleDateString("en-US", DATE_FMT); }
function fmtRange(a, b) {
  const sameMonth = a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear();
  if (sameMonth) {
    return `${a.toLocaleDateString("en-US", { month: "short", day: "numeric" })}–${b.getDate()}, ${b.getFullYear()}`;
  }
  return `${a.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${b.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`;
}
