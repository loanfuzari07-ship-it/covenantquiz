export type QuizQuestion = {
  phase: string;
  question: string;
  options: string[];
  validations: { [key: number]: string } | null;
  universalValidation: string | null;
};

export const quizData: QuizQuestion[] = [
  {
    phase: "Step 1",
    question: "What's actually happening in your marriage right now?",
    options: [
      "We've grown apart. We coexist but there's no real connection anymore.",
      "He's checked out. I feel like I'm the only one still trying.",
      "We're in constant conflict. Arguments, tension or silence most days.",
      "He's said he wants out. Or already asked for a separation."
    ],
    validations: null,
    universalValidation: null
  },
  {
    phase: "Step 2",
    question: "When you picture your marriage six months from now, what do you feel?",
    options: [
      "Fear. I honestly can't picture it getting better.",
      "Confusion. I don't know what's real between us anymore.",
      "Grief. I miss who we used to be together.",
      "Determination. I refuse to give up even when I don't know how."
    ],
    validations: {
      0: "That fear makes complete sense. It also means you still care. Keep going.",
      1: "Confusion at this stage is completely normal. Your answers will bring clarity.",
      2: "That grief means something. It means the love is still there. Keep going.",
      3: "That determination is exactly what restoration is built on. Keep going."
    },
    universalValidation: null
  },
  {
    phase: "Step 3",
    question: "Is there someone else involved? Or do you suspect there might be?",
    options: [
      "Yes. I know for certain there is.",
      "I suspect it but I don't have proof.",
      "No. But the emotional connection between us is completely gone.",
      "I'm not sure. He's just different and I don't know why."
    ],
    validations: null,
    universalValidation: null
  },
  {
    phase: "Step 4",
    question: "What scares you most about where things are heading?",
    options: [
      "Losing my family. Everything we built together.",
      "Feeling like I failed. Like I wasn't enough.",
      "My children growing up in a broken home.",
      "Being alone and starting over at this point in my life."
    ],
    validations: null,
    universalValidation: null
  },
  {
    phase: "Step 5",
    question: "What have you already tried?",
    options: [
      "Couples therapy or marriage counseling.",
      "Trying harder. Being more patient. Being a better wife.",
      "Praying on my own and hoping things would change.",
      "Nothing yet. I don't know where to start."
    ],
    validations: null,
    universalValidation: "Most women try harder before they try smarter. There is a different approach. And it works even when you are the only one willing to try."
  },
  {
    phase: "Step 6",
    question: "How important is faith to you in this process?",
    options: [
      "Very. I believe God can restore what looks broken beyond repair.",
      "Somewhat. I'm open to it but I'm not deeply religious.",
      "Not religious. But open to anything that actually works.",
      "Skeptical. But I'm desperate enough to try something new."
    ],
    validations: null,
    universalValidation: null
  },
  {
    phase: "Last step",
    question: "If there was a specific 21-day practice that women in your exact situation have used to restore their marriages, how committed would you be to following it?",
    options: [
      "Completely. I will do whatever it takes.",
      "Very committed. If I believed it could actually work.",
      "Somewhat. I would want to see some results first.",
      "Honestly, I've lost hope. But I'm still here."
    ],
    validations: null,
    universalValidation: null
  }
];
