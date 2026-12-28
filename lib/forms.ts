export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "date" | "select" | "checks" | "multiline";
  options?: string[];
  optional?: boolean;
  full?: boolean;
  help?: string;
  autoComplete?: string;
};

export type FormType = "general" | "consultation" | "school" | "parent" | "corporate" | "community";
export type FormConfig = { title: string; intro: string; submit: string; fields: Field[]; consent: string; note?: string };

const name: Field = { name: "name", label: "Full name", autoComplete: "name" };
const email: Field = { name: "email", label: "Email", type: "email", autoComplete: "email" };
const phone: Field = { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" };
const consent = "I agree that Excellence Ecosystem may use these details to respond to my enquiry.";
const ages = ["5 to 7 years", "8 to 10 years", "11 to 13 years", "14 to 17 years"];

export const forms: Record<FormType, FormConfig> = {
  general: {
    title: "General enquiry",
    intro: "Ask us anything about our philosophy, programmes or services.",
    submit: "Prepare enquiry",
    consent,
    fields: [
      name, email, phone,
      { name: "interest", label: "Area of interest", type: "select", options: ["Personal transformation", "Schools and child development", "Corporate solutions", "Graphology and Graphotherapy", "Signature Astrology", "Community", "Something else"] },
      { name: "message", label: "Message", type: "multiline", full: true },
    ],
  },
  consultation: {
    title: "Book a consultation",
    intro: "Tell us what you would like to work on and when suits you. We will agree the format and scope with you before anything begins.",
    submit: "Prepare request",
    consent,
    fields: [
      name, email, phone,
      { name: "service", label: "Service", type: "select", options: ["One-to-one consultation", "Personalised coaching", "Goal-setting and accountability", "Lifestyle and wellness guidance", "Individual development planning", "Group workshop", "Graphology and Graphotherapy consultation", "Signature Astrology consultation", "Signature design consultation"] },
      { name: "time", label: "Preferred time", type: "select", options: ["Weekday morning", "Weekday afternoon", "Weekday evening", "Weekend", "Flexible"] },
      { name: "requirements", label: "What would you like help with?", type: "multiline", full: true },
    ],
  },
  school: {
    title: "School collaboration",
    intro: "Share a little about your school and we will suggest a suitable starting point for a collaboration meeting.",
    submit: "Prepare enquiry",
    consent,
    note: "Please do not include children's names, handwriting samples or reports in this form.",
    fields: [
      { name: "school", label: "School name", autoComplete: "organization" },
      { name: "location", label: "School location" },
      { name: "name", label: "Contact person", autoComplete: "name" },
      { name: "designation", label: "Designation", autoComplete: "organization-title" },
      email, phone,
      { name: "students", label: "Number of students", type: "number", optional: true },
      { name: "classes", label: "Classes or age groups" },
      { name: "interests", label: "Areas of interest", type: "checks", full: true, options: ["School management programme", "Teacher development", "Parent awareness", "Children's handwriting development", "Graphology awareness", "Customised school event"] },
      { name: "format", label: "Preferred workshop format", type: "select", options: ["Introductory awareness seminar", "Teacher workshop", "Parent orientation session", "Child handwriting development session", "Customised school programme", "Not sure yet"] },
      { name: "requirements", label: "Additional requirements", type: "multiline", optional: true, full: true },
    ],
  },
  parent: {
    title: "Parent enquiry",
    intro: "Ask about parent sessions or handwriting practice for your child.",
    submit: "Prepare enquiry",
    consent: "I am the child's parent or guardian and agree that Excellence Ecosystem may use these details to respond to my enquiry.",
    note: "We only need an age group. Please do not share your child's name, health details or school reports here.",
    fields: [
      { name: "name", label: "Parent or guardian name", autoComplete: "name" },
      email, phone,
      { name: "age", label: "Child's age group", type: "select", options: ages },
      { name: "interest", label: "Area of interest", type: "select", options: ["Parent awareness session", "Handwriting improvement", "Graphotherapy-based practice", "Confidence and self-expression", "Parent-child communication"] },
      { name: "message", label: "Your enquiry", type: "multiline", full: true },
    ],
  },
  corporate: {
    title: "Corporate enquiry",
    intro: "Tell us about your organisation and what you want a session to achieve.",
    submit: "Prepare enquiry",
    consent,
    fields: [
      { name: "company", label: "Company or organisation", autoComplete: "organization" },
      { name: "name", label: "Contact person", autoComplete: "name" },
      { name: "designation", label: "Designation", autoComplete: "organization-title" },
      { name: "department", label: "Department", type: "select", options: ["Human Resources", "Learning and Development", "Employee Engagement", "Leadership or ownership", "Other"] },
      email, phone,
      { name: "employees", label: "Number of employees", type: "select", options: ["Up to 50", "51 to 200", "201 to 1,000", "More than 1,000"] },
      { name: "format", label: "Preferred training format", type: "select", options: ["60 to 90 minute introduction", "Half-day workshop", "Full-day workshop", "Customised HR programme", "Employee engagement event", "Leadership and management session", "Online workshop", "Not sure yet"] },
      { name: "interests", label: "Areas of interest", type: "checks", full: true, options: ["HR and employee development", "Graphology and self-awareness", "Graphotherapy-based practice", "Signature Astrology and awareness", "Corporate wellness", "Leadership and team development"] },
      { name: "date", label: "Preferred date", type: "date", optional: true },
      { name: "requirements", label: "Additional requirements", type: "multiline", optional: true, full: true },
    ],
  },
  community: {
    title: "Community registration",
    intro: "Register your interest in community activities and awareness sessions.",
    submit: "Prepare registration",
    consent: "I agree that Excellence Ecosystem may use these details to contact me about community activities. I can withdraw at any time.",
    fields: [
      name, email,
      { ...phone, optional: true },
      { name: "city", label: "City", autoComplete: "address-level2" },
      { name: "interests", label: "How would you like to take part?", type: "checks", full: true, optional: true, options: ["Attend community sessions", "Volunteer", "Suggest a local initiative"] },
    ],
  },
};
