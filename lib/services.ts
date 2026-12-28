import type { Action, Feature, Step } from "@/components/ui";

/** Content for every service page. Rendered by components/ServicePage. */
export type Service = {
  path: string;
  title: string;
  description: string;
  parent?: Action;
  audience: string[];
  offerTitle: string;
  offerIntro: string;
  offers: string[];
  highlight?: { title: string; intro: string; items: Feature[] };
  stepsTitle: string;
  steps: Step[];
  scopeTitle: string;
  scope: string[];
  ctaTitle: string;
  cta: Action;
  related: Action;
};

const schools: Action = { label: "Schools and child development", href: "/schools" };
const corporate: Action = { label: "Corporate solutions", href: "/corporate" };
const schoolCta: Action = { label: "Request a school meeting", href: "/contact/school" };
const corporateCta: Action = { label: "Send a corporate enquiry", href: "/contact/corporate" };
const consultCta: Action = { label: "Book a consultation", href: "/contact/consultation" };

const schoolSteps: Step[] = [
  { title: "Meet", text: "We listen to the school's goals and explain our approach and its limits." },
  { title: "Plan", text: "We agree the audience, content, format and consent process together." },
  { title: "Deliver", text: "We run the agreed sessions with age-appropriate activities." },
  { title: "Follow up", text: "We gather feedback and discuss what would be useful next." },
];
const corporateSteps: Step[] = [
  { title: "Discover", text: "Understand the organisation's objectives." },
  { title: "Discuss", text: "Meet HR or the relevant decision-makers." },
  { title: "Customise", text: "Prepare a workshop structure." },
  { title: "Deliver", text: "Conduct the agreed session, then review feedback together." },
];
const consultSteps: Step[] = [
  { title: "Enquire", text: "Tell us what you are curious about and when suits you." },
  { title: "Agree", text: "We explain the scope and confirm your consent before reviewing any sample." },
  { title: "Meet", text: "You take part in a guided, reflective one-to-one session." },
  { title: "Practise", text: "You leave with simple exercises or reflections to try yourself." },
];

const service = <T extends Record<string, Service>>(s: T) => s;

export const services = service({
  management: {
    path: "/schools/management",
    title: "School management collaboration",
    description: "Customised workshops and awareness sessions that help school leaders support handwriting and personal development across the school.",
    parent: schools,
    audience: ["Principals and vice-principals", "Trustees and school owners", "Academic and wellbeing coordinators"],
    offerTitle: "Programmes shaped around your school",
    offerIntro: "Start with one seminar or plan a wider initiative. Final content is agreed with your team.",
    offers: ["Introduction to Graphology and handwriting awareness", "Handwriting as an individual mode of expression", "Handwriting development initiatives", "Child personality-development awareness", "Parent engagement programmes", "Teacher awareness workshops", "School-wide handwriting and personal development initiatives", "Customised school wellness and development events"],
    stepsTitle: "How a collaboration works",
    steps: schoolSteps,
    scopeTitle: "What we ask of every school",
    scope: ["School approval and appropriate parent or guardian consent before children take part.", "No use of Graphology for admissions, grading, discipline or psychological diagnosis.", "Secure handling of handwriting samples, with nothing displayed publicly without permission."],
    ctaTitle: "Bring Excellence Ecosystem to your school",
    cta: schoolCta,
    related: { label: "See teacher development", href: "/schools/teachers" },
  },
  teachers: {
    path: "/schools/teachers",
    title: "Teacher development",
    description: "Workshops on handwriting awareness, positive communication and supportive classrooms, designed for working teachers.",
    parent: schools,
    audience: ["Primary and secondary teachers", "Special activity and language teachers", "School counsellors and coordinators"],
    offerTitle: "Workshop topics",
    offerIntro: "The emphasis is on awareness, observation, constructive communication and development.",
    offers: ["Introduction to Graphology", "Handwriting observation and awareness", "Understanding individual learning differences", "Positive communication with children", "Encouraging confidence and self-expression", "Handwriting practice techniques", "Graphotherapy-based handwriting exercises", "Teacher-parent communication", "Creating a supportive classroom environment"],
    stepsTitle: "How a workshop comes together",
    steps: schoolSteps,
    scopeTitle: "Observation, never diagnosis",
    scope: ["Graphology is not a scientifically established way to diagnose personality, intelligence, learning disability or any psychological condition.", "Teachers are encouraged to notice and support, not label.", "Developmental or clinical concerns should go to appropriately qualified professionals."],
    ctaTitle: "Plan a workshop for your teachers",
    cta: schoolCta,
    related: { label: "See parent awareness", href: "/schools/parents" },
  },
  parents: {
    path: "/schools/parents",
    title: "Parent awareness",
    description: "Understand your child better and support their development better, with practical sessions for parents and guardians.",
    parent: schools,
    audience: ["Parents and guardians of school-age children", "Parent-teacher associations", "Schools planning a parent orientation"],
    offerTitle: "What parent sessions cover",
    offerIntro: "Practical guidance you can use at home, without labelling, comparing or judging a child through handwriting.",
    offers: ["Introduction to Graphology for parents", "Understanding handwriting habits", "Handwriting improvement awareness", "Graphotherapy-based practice exercises", "Encouraging confidence and self-expression", "Positive reinforcement", "Building healthy routines", "Parent-child communication", "Creating a supportive home environment"],
    stepsTitle: "How to take part",
    steps: [
      { title: "Enquire", text: "Share your contact details and your child's age group only." },
      { title: "Talk", text: "We learn what you would like to support and explain what we can offer." },
      { title: "Attend", text: "Join a parent session, through your school or as arranged with us." },
      { title: "Practise", text: "Use short, encouraging routines at home and share your feedback." },
    ],
    scopeTitle: "Your child's privacy comes first",
    scope: ["We never ask for sensitive information about a child in an enquiry.", "Handwriting samples are reviewed only with your consent.", "Handwriting practice does not treat medical, developmental or psychological conditions."],
    ctaTitle: "Ask about a parent session",
    cta: { label: "Send a parent enquiry", href: "/contact/parent" },
    related: { label: "See children's handwriting", href: "/schools/handwriting" },
  },
  handwriting: {
    path: "/schools/handwriting",
    title: "Children's handwriting development",
    description: "Structured, encouraging handwriting practice that helps children build comfort, consistency and confidence in expressing themselves.",
    parent: schools,
    audience: ["School-age children, in groups arranged by age", "Schools adding handwriting to their activity calendar", "Parents looking for guided practice"],
    offerTitle: "Activities for children",
    offerIntro: "Sessions are age-appropriate and focused on practice, not performance.",
    offers: ["Handwriting improvement exercises", "Graphotherapy-based writing practice", "Letter formation and writing habits", "Consistency and neatness exercises", "Confidence-building activities", "Self-expression and reflection", "Goal-setting and positive habits", "Focus and practice activities"],
    highlight: {
      title: "What Graphotherapy-based practice looks like",
      intro: "We present Graphotherapy as structured handwriting practice and habit development.",
      items: [
        { title: "Comfort", text: "Writing posture awareness, pen-holding and ease while writing." },
        { title: "Form", text: "Letter formation, spacing and alignment exercises." },
        { title: "Routine", text: "Short guided writing routines with regular practice and feedback." },
      ],
    },
    stepsTitle: "How sessions are arranged",
    steps: schoolSteps,
    scopeTitle: "Safeguards for every child",
    scope: ["Parent or guardian consent and school approval come before participation.", "Names, handwriting and reports are never displayed publicly without permission.", "We do not claim that handwriting exercises cure conditions or guarantee personality changes."],
    ctaTitle: "Start handwriting practice at your school",
    cta: schoolCta,
    related: { label: "Send a parent enquiry", href: "/contact/parent" },
  },
  hr: {
    path: "/corporate/hr-employee-development",
    title: "HR and employee development",
    description: "Customised workshops for employee engagement, personal effectiveness, communication and self-awareness.",
    parent: corporate,
    audience: ["HR directors and managers", "Learning, development and training heads", "Employee engagement teams", "Business owners, department heads and team leaders"],
    offerTitle: "Topics you can build from",
    offerIntro: "Choose the themes that fit your people. We combine them into one clear session or a longer programme.",
    offers: ["Understanding individual differences", "Personal development awareness", "Communication and interpersonal skills", "Personal effectiveness and accountability", "Employee engagement workshops", "Team interaction and relationship development", "Handwriting awareness and self-reflection", "Signature awareness and personal identity", "Handwriting practice for self-discipline"],
    highlight: {
      title: "Formats that fit the working day",
      intro: "Final duration and content are agreed with your organisation.",
      items: [
        { title: "Introductory session", text: "60 to 90 minutes, on site or online." },
        { title: "Half-day or full-day workshop", text: "Guided group activities with time for reflection and discussion." },
        { title: "Customised HR programme", text: "A planned series, engagement event or leadership session, with optional one-to-one consultations." },
      ],
    },
    stepsTitle: "How we work with your team",
    steps: corporateSteps,
    scopeTitle: "Clear limits for HR",
    scope: ["Handwriting and signature analysis is never used for recruitment, promotion, performance ratings, discipline or termination.", "Taking part in personal handwriting or signature activities is always voluntary.", "Individual interpretations are not shared with HR or managers without explicit permission."],
    ctaTitle: "Plan a session for your people",
    cta: corporateCta,
    related: { label: "See Graphology workshops", href: "/corporate/graphology-workshops" },
  },
  corporateGraphology: {
    path: "/corporate/graphology-workshops",
    title: "Corporate Graphology workshops",
    description: "An introduction to handwriting awareness as an exploratory, reflective group activity for employees.",
    parent: corporate,
    audience: ["Teams looking for a fresh self-awareness activity", "Employee engagement and wellbeing leads", "Offsites, team days and leadership groups"],
    offerTitle: "What a workshop can include",
    offerIntro: "Employees explore their own handwriting as a starting point for reflection.",
    offers: ["Introduction to handwriting awareness", "Handwriting observation as a reflective activity", "Personal handwriting patterns and habits", "Self-awareness exercises", "Writing habits and consistency", "Individual reflection activities", "Personal development planning", "Guided group workshops"],
    stepsTitle: "How we work with your team",
    steps: corporateSteps,
    scopeTitle: "A reflective activity, not an assessment",
    scope: ["Graphology is not a validated method for determining honesty, intelligence, personality traits, job suitability or performance.", "Informed consent is obtained before any handwriting is reviewed.", "Workshop feedback is kept separate from personal consultation information."],
    ctaTitle: "Bring a new dimension of personal development to your organisation",
    cta: corporateCta,
    related: { label: "See Graphotherapy-based practice", href: "/graphotherapy" },
  },
  graphology: {
    path: "/graphology",
    title: "Graphology and Graphotherapy",
    description: "Explore handwriting as a mode of expression, then use structured writing practice to build comfort, consistency and good habits.",
    audience: ["Individuals curious about their handwriting", "Parents and schools supporting children's writing", "Organisations planning a reflective workshop"],
    offerTitle: "Two connected practices",
    offerIntro: "Graphology looks at handwriting as a starting point for reflection. Graphotherapy-based practice turns attention to how you write, day by day.",
    offers: ["Introductory Graphology sessions", "One-to-one handwriting consultations", "Guided self-reflection activities", "Structured handwriting practice", "Workshops for schools and parents", "Workshops for employees and teams"],
    highlight: {
      title: "Find the right starting point",
      intro: "The practice is the same in spirit, but each audience has its own format and safeguards.",
      items: [
        { title: "For yourself", text: "A personal consultation with exercises to continue at home.", href: "/contact/consultation" },
        { title: "For a school", text: "Sessions for management, teachers, parents and children.", href: "/schools" },
        { title: "For an organisation", text: "Voluntary group workshops for employee development.", href: "/corporate/graphology-workshops" },
      ],
    },
    stepsTitle: "How a personal consultation works",
    steps: consultSteps,
    scopeTitle: "What handwriting can and cannot tell you",
    scope: ["Graphology is offered as a reflective activity, not a scientific or psychological assessment.", "Graphotherapy-based exercises are not clinical therapy or medical treatment.", "Your samples stay private and are reviewed only with your consent."],
    ctaTitle: "Explore your own handwriting",
    cta: consultCta,
    related: { label: "See Graphotherapy-based practice", href: "/graphotherapy" },
  },
  graphotherapy: {
    path: "/graphotherapy",
    title: "Graphotherapy-based practice",
    description: "Structured writing exercises focused on consistency, comfort and purposeful practice.",
    parent: { label: "Graphology and Graphotherapy", href: "/graphology" },
    audience: ["Adults who want a calm, regular practice", "Employees in a voluntary development session", "Children, through school or parent-led programmes"],
    offerTitle: "What you practise",
    offerIntro: "Small, repeatable exercises that reward attention more than talent.",
    offers: ["Writing consistency", "Writing posture and comfort", "Letter formation and spacing", "Focused writing exercises", "Positive writing routines", "Self-discipline through practice", "Reflection and habit-building"],
    stepsTitle: "How practice begins",
    steps: consultSteps,
    scopeTitle: "Personal development, not treatment",
    scope: ["These are optional personal-development exercises, not clinical therapy or medical treatment.", "We do not promise personality changes or specific results.", "Pain or difficulty while writing should be discussed with a qualified professional."],
    ctaTitle: "Begin a guided writing practice",
    cta: consultCta,
    related: { label: "Send a corporate enquiry", href: "/contact/corporate" },
  },
  signature: {
    path: "/signature-astrology",
    title: "Signature Astrology",
    description: "Optional sessions that use your signature as a starting point for astrology-based reflection on identity and presentation.",
    audience: ["Individuals interested in astrology-based reflection", "Professionals thinking about how they present themselves", "Organisations offering an optional awareness session"],
    offerTitle: "What you can explore",
    offerIntro: "Every session is optional and presented as an interpretive framework.",
    offers: ["Introduction to Signature Astrology", "Signature-related self-reflection sessions", "Personal signature awareness", "Signature design consultation", "Personal identity and presentation", "Individual consultation sessions"],
    stepsTitle: "How a session works",
    steps: consultSteps,
    scopeTitle: "An interpretive framework, not a science",
    scope: ["Signature Astrology is based on astrological interpretation and is not a scientific or evidence-based assessment.", "It is never used to judge job suitability, integrity, recruitment eligibility or professional competence.", "It should not replace professional legal, financial, medical or psychological advice."],
    ctaTitle: "Curious about your signature?",
    cta: consultCta,
    related: { label: "See signature consultation", href: "/signature-astrology/consultation" },
  },
  signatureConsultation: {
    path: "/signature-astrology/consultation",
    title: "Signature consultation",
    description: "A one-to-one session on how your signature looks, feels to write and represents you.",
    parent: { label: "Signature Astrology", href: "/signature-astrology" },
    audience: ["Anyone unhappy with or unsure about their signature", "Professionals and business owners who sign often", "People drawn to astrology-based reflection"],
    offerTitle: "What the consultation covers",
    offerIntro: "Choose signature design, astrology-based reflection or both.",
    offers: ["A review of your current signature, with your consent", "Reflection on identity and presentation", "Signature design options to try", "Guided practice for writing it comfortably and consistently", "Optional astrology-based interpretation"],
    stepsTitle: "How a consultation works",
    steps: consultSteps,
    scopeTitle: "Before you change a signature",
    scope: ["Check with your bank and other institutions first, as they may need updated records.", "Do not send images of your signature through the enquiry form.", "We do not promise that a new signature will change events or outcomes."],
    ctaTitle: "Request a signature consultation",
    cta: consultCta,
    related: { label: "About Signature Astrology", href: "/signature-astrology" },
  },
});
