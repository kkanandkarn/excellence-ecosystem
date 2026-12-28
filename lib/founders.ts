export type Founder = { slug: string; name: string; initials: string; role: string; summary: string; focus: string[]; experience: string[] };

export const founders: Record<"sharma" | "priya", Founder> = {
  sharma: {
    slug: "/about/bd-sharma",
    name: "B.D. Sharma",
    initials: "BD",
    role: "Co-founder, Excellence Ecosystem",
    summary: "A human transformation and wellness professional whose work spans metabolic health, nutrition coaching, handwriting and leadership.",
    focus: ["Human transformation and wellness", "Metabolic health and nutrition coaching", "Fitness and body-composition assessment", "Graphology and Graphotherapy practice", "Children's handwriting and personality-development awareness", "Signature Astrology and signature consultation"],
    experience: ["10 years of Indian Air Force service", "Leadership, training and customer-relations experience", "Professional experience with established automotive and fitness-sector organisations"],
  },
  priya: {
    slug: "/about/priya",
    name: "Ms. Priya",
    initials: "P",
    role: "Co-founder, Excellence Ecosystem",
    summary: "A certified fitness professional and workout expert who designs personal, holistic fitness plans.",
    focus: ["Fitness and workout expertise", "Holistic fitness and wellness", "Personalised fitness planning", "One-to-one and online training"],
    experience: ["Fitness-certified professional", "Experience working with high-end fitness clientele", "Association with SK 27 Gym"],
  },
};
