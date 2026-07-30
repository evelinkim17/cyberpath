export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export type Lesson = {
  id: string;
  roadmapId: string;
  title: string;
  description: string;
  duration: string;
  xp: number;

  sections: {
    heading: string;
    content: string;
  }[];

  quiz: QuizQuestion[];
};

export const lessons: Lesson[] = [
  {
    id: "what-is-cybersecurity",
    roadmapId: "what-is-cybersecurity",
    title: "What is Cybersecurity?",
    description:
      "Understand what cybersecurity means, what it protects, and why it matters in everyday life.",

    duration: "8 min",
    xp: 50,

    sections: [
      {
        heading: "What is cybersecurity?",
        content:
          "Cybersecurity is the practice of protecting computers, networks, applications, and data from unauthorized access, misuse, damage, or disruption.",
      },

      {
        heading: "What are we protecting?",
        content:
          "Cybersecurity protects things such as personal information, passwords, financial information, computer systems, websites, and business data.",
      },

      {
        heading: "The three goals of security",
        content:
          "A common way to understand cybersecurity is through confidentiality, integrity, and availability. Confidentiality means information is only accessible to authorized people. Integrity means information remains accurate and trustworthy. Availability means systems and information are accessible when they are needed.",
      },

      {
        heading: "Cybersecurity is more than hacking",
        content:
          "Cybersecurity includes much more than finding vulnerabilities. It involves preventing attacks, detecting suspicious activity, responding to incidents, managing risks, protecting information, and helping people use technology safely.",
      },
    ],

    quiz: [
      {
        question: "What is the main purpose of cybersecurity?",
        options: [
          "To make computers faster",
          "To protect systems and information",
          "To create websites",
          "To replace computer hardware",
        ],
        correctAnswer: 1,
        explanation:
          "Cybersecurity focuses on protecting systems, networks, applications, and information from threats.",
      },

      {
        question: "What does confidentiality mean?",
        options: [
          "Information is always available",
          "Information is accurate",
          "Only authorized people can access information",
          "Information is deleted regularly",
        ],
        correctAnswer: 2,
        explanation:
          "Confidentiality means preventing unauthorized people from accessing information.",
      },

      {
        question: "Which of these is part of cybersecurity?",
        options: [
          "Risk management",
          "Incident response",
          "Access control",
          "All of the above",
        ],
        correctAnswer: 3,
        explanation:
          "Cybersecurity covers many areas, including risk management, incident response, access control, and more.",
      },
    ],
  },
];