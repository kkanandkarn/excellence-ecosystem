export type PillarKey = "health" | "wealth" | "relationships" | "gratitude";

export type Pillar = {
  key: PillarKey;
  name: string;
  summary: string;
  intro: string;
  strengthSign: string;
  areas: string[];
  spill: string[];
  hour: { learn: string; visualise: string; activity: string };
  firstAction: string;
  eee: { environment: string; ecosystem: string; execution: string };
  compounding: string;
};

export const pillars: Pillar[] = [
  {
    key: "health",
    name: "Health",
    summary: "The foundation of energy, vitality and the ability to enjoy life.",
    intro:
      "Health shapes how much energy you bring to everything else. We focus on education, routine and consistency rather than quick fixes.",
    strengthSign: "You enjoy good health, energy or fitness.",
    areas: [
      "Fitness and physical wellbeing",
      "Weight management",
      "Nutrition and healthy eating habits",
      "Metabolic health education",
      "Lifestyle improvement",
      "Mindfulness and wellness",
      "Healthy ageing",
      "Physical activity and consistency",
    ],
    spill: [
      "Better energy may improve your ability to work.",
      "Improved routines may support greater discipline.",
      "Better physical wellbeing may positively influence relationships.",
      "A healthier lifestyle may create greater appreciation for life.",
    ],
    hour: {
      learn: "Learn about wellness and healthy habits.",
      visualise: "Visualise a healthier lifestyle.",
      activity: "Practise a physical activity that suits you.",
    },
    firstAction: "Choose one physical activity you can comfortably repeat this week, and decide when you will do it.",
    eee: {
      environment: "Keep walking shoes, water and simple healthy food within easy reach.",
      ecosystem: "Find a coach, friend or family member who will practise with you or check in.",
      execution: "Fix a time for movement and note each day you complete it.",
    },
    compounding: "One healthy meal becomes a better eating routine.",
  },
  {
    key: "wealth",
    name: "Wealth",
    summary: "Financial stability, growth, freedom and the ability to create value.",
    intro:
      "Wealth is about stability and choice as much as income. We work on awareness, discipline and the thinking behind good decisions.",
    strengthSign: "You have financial stability or satisfactory earnings.",
    areas: [
      "Financial literacy",
      "Wealth creation mindset",
      "Financial discipline",
      "Entrepreneurial thinking",
      "Business development guidance",
      "Goal setting and personal growth",
      "Long-term financial planning awareness",
    ],
    spill: [
      "Better financial discipline may reduce money-related stress.",
      "Improved financial awareness may support family stability.",
      "Greater financial confidence may create opportunities for meaningful contribution.",
      "Better planning may improve personal choices and lifestyle.",
    ],
    hour: {
      learn: "Learn about financial literacy and discipline.",
      visualise: "Visualise your financial goals.",
      activity: "Take one practical planning or execution action.",
    },
    firstAction: "Write down where your money went over the last seven days, without judging any of it.",
    eee: {
      environment: "Keep your accounts, bills and goals in one place that is easy to review.",
      ecosystem: "Talk to family, a mentor or a qualified adviser about what you are working towards.",
      execution: "Set one weekly money review and one small action to complete after it.",
    },
    compounding: "One financial decision becomes a habit of financial discipline.",
  },
  {
    key: "relationships",
    name: "Relationships",
    summary: "The connections that influence our happiness, support and quality of life.",
    intro:
      "Relationships affect how supported we feel at home and at work. We practise the everyday skills that build trust and understanding.",
    strengthSign: "You have strong family, social or personal relationships.",
    areas: [
      "Communication skills",
      "Emotional intelligence",
      "Family relationships",
      "Personal relationships",
      "Conflict resolution",
      "Leadership and people skills",
      "Trust and connection",
      "Healthy boundaries and understanding",
    ],
    spill: [
      "Better communication may reduce unnecessary conflict.",
      "Stronger connections may provide emotional support.",
      "Improved understanding may positively influence family life.",
      "Healthy relationships may create a more supportive environment for personal growth.",
    ],
    hour: {
      learn: "Learn about communication and understanding.",
      visualise: "Visualise healthy connections.",
      activity: "Practise one meaningful interaction.",
    },
    firstAction: "Have one unhurried conversation this week with someone who matters, and mostly listen.",
    eee: {
      environment: "Set aside a regular phone-free time and place to talk.",
      ecosystem: "Tell the people close to you what you are trying to improve and ask for honest feedback.",
      execution: "Plan one meaningful conversation each week and reflect on it afterwards.",
    },
    compounding: "One meaningful conversation becomes better communication.",
  },
  {
    key: "gratitude",
    name: "Gratitude",
    summary: "Recognising and valuing what we have while continuing to grow.",
    intro:
      "Gratitude is noticing what is already good without giving up on what comes next. It grows through reflection, appreciation and contribution.",
    strengthSign: "You naturally appreciate life and recognise what you already have.",
    areas: [
      "Gratitude practices",
      "Mindfulness and awareness",
      "Appreciation and acknowledgement",
      "Positive psychology education",
      "Emotional wellbeing",
      "Purpose and meaning",
      "Journaling and reflection",
      "Giving back and contribution",
    ],
    spill: [
      "Greater appreciation may improve how you experience everyday life.",
      "Reflection may help you recognise existing strengths.",
      "Appreciation may encourage more meaningful relationships.",
      "Giving back may create a stronger sense of purpose and contribution.",
    ],
    hour: {
      learn: "Learn about mindfulness and appreciation.",
      visualise: "Reflect on what you value.",
      activity: "Express gratitude through one meaningful action.",
    },
    firstAction: "Thank one person this week for something specific they did.",
    eee: {
      environment: "Keep a notebook where you will see it at the end of the day.",
      ecosystem: "Share one appreciation at a family meal or team meeting.",
      execution: "Write down three things you valued today, at the same time each evening.",
    },
    compounding: "One expression of gratitude becomes a regular practice of appreciation.",
  },
];

export const getPillar = (key: string) => pillars.find((p) => p.key === key);
