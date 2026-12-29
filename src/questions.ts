export type Question = {
  prompt: string;
  options: string[];
  correctIndex: number;
  hint: string;
};

export const questions: Question[] = [
  {
    prompt: "Who should know your route before you set off?",
    options: [
      "Nobody, if the trail is short",
      "Someone at home who knows when to expect you back",
      "Only the people hiking with you",
    ],
    correctIndex: 1,
    hint: "Tell someone at home, so they can call for help if you're late.",
  },
  {
    prompt: "You hear thunder on an exposed ridge. What should you do?",
    options: [
      "Head down to lower ground",
      "Shelter under a lone tree",
      "Wait on the ridge until it passes",
    ],
    correctIndex: 0,
    hint: "Lightning tends to strike high points and lone trees, so head down.",
  },
  {
    prompt: "You think you're lost. What should you do first?",
    options: [
      "Walk faster to find the trail",
      "Follow the nearest stream",
      "Stop, stay calm and check your map",
    ],
    correctIndex: 2,
    hint: "Stop first. Walking on can take you further from the trail.",
  },
  {
    prompt: "How should you prepare stream water for drinking?",
    options: [
      "Drink it if it looks clear",
      "Bring it to a rolling boil",
      "Let it stand for ten minutes",
    ],
    correctIndex: 1,
    hint: "Clear water can still carry germs. Boiling it kills them.",
  },
  {
    prompt: "Which base layer is best for a cold, wet day?",
    options: ["Cotton", "Denim", "Wool"],
    correctIndex: 2,
    hint: "Wool keeps you warm when it's damp. Cotton and denim don't.",
  },
];
