import { Feature, Rule, LeaderboardBenefit, LikeCriteria } from './types';

export const COMMUNITY_NAME = "Media Valley School";

export const FEATURES: Feature[] = [
  {
    title: "The Goal",
    description: "Simple yet powerful: Help you with Money Making, Growing your mind and character, and taking care of your body.",
    icon: "Target"
  },
  {
    title: "The Community",
    description: "A space for like-minded people to connect, share ideas, and support each other. Stay active and engage!",
    icon: "Users"
  },
  {
    title: "The Classroom",
    description: "Valuable resources and lessons to help you take action. Request specific topics and we provide resources.",
    icon: "BookOpen"
  },
  {
    title: "The Calendar",
    description: "Weekly/Monthly workshops and Q&A calls. Never miss out on important events.",
    icon: "Calendar"
  }
];

export const RULES: Rule[] = [
  { id: 1, title: "Be Positive", description: "Disagreements are fine, but keep it constructive. Help us make this community THE BEST." },
  { id: 2, title: "Make an Effort", description: "Post in the right category, stay on-topic, and add value." },
  { id: 3, title: "No Promotions", description: "No self-promoting, ads, or links to your content. Violating this leads to a ban." },
  { id: 4, title: "No DM Solicitation", description: "Do not DM members to sell or invite to other groups. Scammers will be banned." },
  { id: 5, title: "No Low-Quality Posts", description: "No spam. Let's make this a valuable space for everyone." },
  { id: 6, title: "No Swearing", description: "Especially slurs. We will not hesitate to ban those that make the community unsafe." },
  { id: 7, title: "No Impersonation", description: "Do not pretend to be YouTubers or anyone else." },
  { id: 8, title: "Report Violations", description: "Click the 3 dots on a post to Report to Admin." },
  { id: 9, title: "Earn Levels Legitimately", description: "Do not ask for likes. Engage meaningfully to level up." },
  { id: 10, title: "Report Farming", description: "Report anyone asking for likes just to level up." }
];

export const BENEFITS: LeaderboardBenefit[] = [
  { title: "Direct Contact", description: "Have more contact with Haroon and the team." },
  { title: "Community Fame", description: "Be popular and recognized within the community." },
  { title: "Exclusive Opportunities", description: "Partnerships, Paid Projects, Job Offers, Profile Audits, and 1-1 Strategy Calls." }
];

export const LIKE_CRITERIA: LikeCriteria[] = [
  {
    category: 'Do',
    items: [
      "Tips (Academic, Lifestyle, Mental Health)",
      "Templates & Resources",
      "Kind words & Support",
      "Constructive Advice",
      "Personal Stories & Experiences",
      "Being vulnerable & asking for help"
    ]
  },
  {
    category: 'Dont',
    items: [
      "Unhelpful criticism",
      "Unrelated posts",
      "Self-promo",
      "Spam & Memes",
      "Bullying of any kind",
      "Begging for likes"
    ]
  }
];

export const AI_SYSTEM_INSTRUCTION = `You are the helpful AI community manager for Media Valley School. 
Your goal is to answer questions about the community based on the following rules and information:

${JSON.stringify({ FEATURES, RULES, BENEFITS, LIKE_CRITERIA }, null, 2)}

Tone: Welcoming, encouraging, professional, and helpful.
If asked about something not in the context, politely suggest they ask in the "General" channel of the community.
Keep answers concise and formatted nicely.`;
