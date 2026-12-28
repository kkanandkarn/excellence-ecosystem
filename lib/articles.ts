export type Article = { slug: string; title: string; summary: string; topic: string; sections: { title: string; body: (string | string[])[] }[]; cta: { label: string; href: string } };

export const articles: Article[] = [
  {
    slug: "choosing-your-next-priority",
    title: "How to choose your next priority",
    summary: "A simple way to decide which part of life deserves your focus, without assuming it must be the weakest one.",
    topic: "One Pillar at a Time",
    sections: [
      { title: "Begin with what works", body: ["It is tempting to start with a list of problems. Try the opposite. Name the area of life that feels most stable right now, and write down what keeps it that way.", "Those habits are evidence that you can sustain something. They will help with whatever you choose next."] },
      { title: "Ask what matters now", body: ["Your next priority may be a problem, but it may also be an aspiration. These questions can help:", ["What would I regret leaving untouched for another year?", "Which area takes up most of my thoughts?", "Where would a small improvement be felt every day?", "Which change am I ready to practise, not only wish for?"]] },
      { title: "Choose one, and keep the rest in view", body: ["Pick a single dimension and give it your active effort. The others are not forgotten. Look at all four again after a few weeks and notice what has shifted."] },
    ],
    cta: { label: "Discover your priority", href: "/discover-your-priority" },
  },
  {
    slug: "your-first-hour-of-power",
    title: "Planning your first Hour of Power",
    summary: "How to divide one focused hour between learning, visualising and doing.",
    topic: "Practice",
    sections: [
      { title: "Prepare the space", body: ["Choose a time you can protect and a place with few interruptions. Put your phone out of reach unless you need it for the activity."] },
      { title: "Give each part a job", body: [["Learn for 20 minutes: read or listen to one useful idea about your chosen dimension.", "Visualise for 20 minutes: picture what acting on that idea looks like in an ordinary week.", "Act for 20 minutes: do one small thing that belongs to that picture."]] },
      { title: "Finish with one line", body: ["Write a single sentence about what you did and what you will repeat. If an hour is too much today, keep the order and shorten each part."] },
    ],
    cta: { label: "Explore the Hour of Power", href: "/hour-of-power" },
  },
  {
    slug: "supporting-handwriting-at-home",
    title: "Supporting your child's handwriting at home",
    summary: "Short, encouraging routines that build comfort and confidence without comparison.",
    topic: "Parents",
    sections: [
      { title: "Make writing comfortable", body: ["Check that your child can sit with feet supported and the page at an easy angle. A relaxed grip matters more than a perfect one."] },
      { title: "Keep practice short", body: ["A few calm minutes on most days is easier to sustain than one long session. Let your child choose some of what they write: a list, a caption, a note to a grandparent."] },
      { title: "Praise effort, avoid labels", body: ["Point to something specific, such as even spacing or a steady line. Avoid comparing siblings or classmates, and do not read character into handwriting.", "If writing is painful or a difficulty persists, speak to your child's teacher or a qualified professional."] },
    ],
    cta: { label: "See parent sessions", href: "/schools/parents" },
  },
  {
    slug: "ethical-handwriting-workshops-at-work",
    title: "Running a handwriting workshop ethically at work",
    summary: "What HR teams should settle before offering Graphology as a voluntary, reflective activity.",
    topic: "Corporate",
    sections: [
      { title: "Be clear about the purpose", body: ["Present the session as an exploratory activity for self-reflection. It is not an assessment, and it says nothing reliable about ability, honesty or performance."] },
      { title: "Agree the ground rules", body: [["Participation is voluntary, with no consequence for opting out.", "Informed consent comes before any sample is reviewed.", "Personal interpretations belong to the employee, not to HR.", "Nothing from the session enters an employee record."]] },
      { title: "Measure the right thing", body: ["Ask whether people found the session useful and what they would like next. Keep that feedback separate from anything personal."] },
    ],
    cta: { label: "Send a corporate enquiry", href: "/contact/corporate" },
  },
];
