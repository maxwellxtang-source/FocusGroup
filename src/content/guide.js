module.exports = {
  title: "How to Actually Use AI",
  subtitle: "A guide for Group C — using AI as a thinking tool, not an answer machine",
  intro: [
    "Most of you have used AI to get answers. That's the wrong tool for this.",
    "Getting an answer from AI is like having someone else do your pushups — you watched it happen, nothing got stronger. This test is specifically designed so that if you ask AI 'what is decoherence' and copy down the answer, you will fail the post-test. The questions require you to argue, synthesize, and reason across ideas — things you can only do if you actually understand the material.",
    "AI can get you to real understanding faster than reading alone. But only if you use it to think, not to avoid thinking. The students in Group B have exactly the same AI access you do. The difference is how you use it.",
    "One way to think about it: if you can't explain something in your own words to someone who has never heard of it — without looking anything up — you don't actually know it yet. That's the standard. Use AI to get there, not to fake it.",
  ],
  ruleThatMattersMost: {
    heading: "The rule that matters most",
    body: [
      "Before you ask AI anything, write down what you think first.",
      "Even one sentence. Even if it's wrong. Your thinking has to come before AI's response — not after.",
      "If you open AI before forming your own view, you're receiving, not thinking. Nothing will stick.",
    ],
  },
  principles: [
    {
      number: 1,
      title: "Form your own understanding before you open AI",
      body: "Read the passage first. Then close it and write down — on paper or in a notes app — what you think you understand and what specifically confuses you. You are not summarizing. You are identifying the edge of your own understanding.\nAI should respond to your thinking, not create it. If the first thing you do is open AI, you skip the most important part: the moment where your brain has to struggle with something new. That struggle is where learning happens.",
      bad: "Explain superposition to me.",
      good: "I just read about superposition and I think it means a particle exists in multiple states until you look at it — but I don't understand how 'looking at it' actually changes anything physical. What am I missing?",
    },
    {
      number: 2,
      title: "Never ask what. Always ask why and how.",
      body: "'What is loss aversion' is a search query. You could Google it. 'Why do people feel losses more strongly than equivalent gains — what is happening psychologically that produces this asymmetry' is a thinking question. One gets you a definition you'll forget in an hour. The other gets you a mechanism you can reason from.\nThe post-test questions never ask what. They ask why, how, and what follows from that. Every question you ask AI should be practice for the test you are about to take.",
      bad: "What is the observer effect?",
      good: "Why does measuring a quantum system change it? I understand that it does, but I don't understand the mechanism — is it the physical interaction, or something deeper about what measurement means?",
    },
    {
      number: 3,
      title: "Make a prediction before you read the answer.",
      body: "Before asking AI to explain something, make a prediction. Commit to an answer — even a guess — then ask AI to evaluate your reasoning. This forces you to engage rather than passively absorb. It also tells you exactly where your understanding breaks down, which is far more useful than a clean explanation that slides past you.\nThe goal is not to be right. The goal is to find out specifically where you are wrong, so you can fix it.",
      bad: "Explain why the interference pattern disappears when you add a detector.",
      good: "My guess is the detector destroys the interference pattern because it physically disturbs the electron. But I have a feeling that's not quite right — can you tell me where my reasoning breaks down and what the more precise explanation is?",
    },
    {
      number: 4,
      title: "Find where the concept breaks.",
      body: "Every concept has limits, exceptions, and critics. The reading gives you the clean version. The test asks about the messy reality. Ask AI where each concept goes wrong — what it doesn't explain, what the strongest objections are, where researchers disagree.\nThis is where the real understanding lives. Anyone can define decoherence. Very few people can explain what decoherence fails to solve and why that gap matters. The hard questions on this test live in exactly that gap.",
      bad: "Can you give me an example of the sunk cost fallacy?",
      good: "I understand the sunk cost fallacy, but I'm not sure when it's actually a fallacy versus when past investment genuinely does provide useful information about future outcomes. Is there a clear line, and how do you know which situation you're in?",
    },
    {
      number: 5,
      title: "Force connections AI won't make for you.",
      body: "The hardest questions on this test combine two or more concepts in ways the reading never spells out. No one will hand you those connections — you have to generate them yourself. Ask AI questions that require it to reason across concepts, not just explain them one at a time.\nA useful prompt structure: 'Concept A and Concept B both seem to apply to this situation — do they make the same prediction, or do they conflict? Which one dominates and why?' This is exactly the kind of reasoning the synthesis questions reward.",
      bad: "Explain loss aversion and then explain the sunk cost fallacy.",
      good: "I can see how sunk cost fallacy and loss aversion are related, but I think they might sometimes make conflicting predictions about what someone will do. Can you walk me through a case where they pull in opposite directions, and explain which one wins out?",
    },
  ],
  samplePrompts: {
    BE: [
      {
        label: "For clarifying the mechanism",
        text: "I think loss aversion means people hate losing money — but I'm not sure if that's the same as being risk-averse. Are they the same thing, or is there a real distinction? Can you give me a case where someone is loss-averse but not risk-averse?",
      },
      {
        label: "For finding the limits",
        text: "The sunk cost fallacy says past investment should be irrelevant to future decisions. But sometimes past investment does give you useful information — like if you've already spent a year learning something, you know more about it now. Where exactly is the line between a genuine reason to continue and a fallacy?",
      },
      {
        label: "For synthesis",
        text: "I'm trying to understand how the endowment effect and loss aversion relate to each other. My guess is the endowment effect is basically loss aversion applied to ownership specifically — but I'm not sure if that's right or if they're actually distinct things. Can you pressure-test my reasoning?",
      },
      {
        label: "For pushing into hard territory",
        text: "Decoherence is supposed to explain why we don't see quantum superposition in everyday life. But someone told me decoherence doesn't actually solve the measurement problem. I don't understand the difference — can you explain what decoherence does solve and what it specifically doesn't?",
      },
    ],
    QM: [
      {
        label: "For clarifying the mechanism",
        text: "I understand that the double-slit experiment shows wave behavior when unobserved and particle behavior when observed. What I don't get is what 'observed' actually means here — does a camera count? Does a human have to look at it? Where does the wave function actually collapse?",
      },
      {
        label: "For finding the limits",
        text: "Copenhagen says don't ask what happens before measurement. Many Worlds says every outcome happens in a parallel universe. Both make identical predictions. My question is: if two theories predict exactly the same thing, is there any scientific way to choose between them — or is this just philosophy?",
      },
      {
        label: "For synthesis",
        text: "I think the observer effect and decoherence are related but different things — my guess is that the observer effect is about a single measurement disturbing a particle, while decoherence is about a particle losing its quantum properties through many interactions with its environment over time. Is that distinction right, and where does it break down?",
      },
      {
        label: "For pushing into hard territory",
        text: "The uncertainty principle says position and momentum can't both be precisely known. I understand the measurement explanation — hitting a particle with a photon disturbs it. But I read that this explanation is actually incomplete. What's the deeper reason, and why does the measurement disturbance story fall short?",
      },
    ],
  },
  hardQuestions: {
    intro:
      "These are the kinds of questions the post-test rewards. Before asking AI, try to answer each one yourself — even partially. Then use AI to find out where your reasoning breaks down.",
    howTo: [
      "Step 1 — Read the question and write your own answer, even just a sentence.",
      "Step 2 — Ask AI to evaluate your reasoning, not to answer it for you.",
      "Step 3 — Ask AI what the strongest objection to your answer is.",
      "Step 4 — Revise your answer. Can you now argue it without AI's help?",
    ],
    BE: [
      "Sunk cost fallacy and loss aversion are related but distinct. Can you construct a single scenario where both are operating simultaneously — and explain what each one is contributing separately?",
      "Prospect theory says people become risk-seeking in the domain of losses. But loss aversion says people hate losses and try to avoid them. These seem to contradict each other. Do they? How do you reconcile them?",
      "The endowment effect says people overvalue what they own. Is this actually irrational — or could there be a rational explanation for why owning something makes it genuinely worth more to you?",
      "Behavioral economists use 'nudges' to steer people's decisions using cognitive biases. At what point does a nudge become manipulation? Is there a principled line, or is it just a matter of degree?",
      "If loss aversion varies significantly across cultures, what does that imply for the universality of Prospect Theory? Does cultural variation disprove the theory, refine it, or neither?",
    ],
    QM: [
      "The observer effect and decoherence both involve a quantum system interacting with its environment — but they explain different things. What exactly does each one explain that the other doesn't?",
      "Copenhagen says wave function collapse is instantaneous. Many Worlds says it never happens. Decoherence says superpositions spread into the environment. Are these three different answers to the same question, or are they answering different questions?",
      "The uncertainty principle is a fundamental limit on knowledge, not a measurement limitation. What are the implications of this for what science can in principle know — not just in physics, but as a general claim about the limits of knowledge?",
      "Entanglement produces nonlocal correlations but cannot be used to transmit information faster than light. Why not? What would have to be different about the universe for it to allow faster-than-light signaling via entanglement?",
      "Decoherence explains why we don't observe superposition in everyday objects, but doesn't fully solve the measurement problem. What exactly is the gap — what question does decoherence leave unanswered, and why is that gap philosophically significant?",
    ],
  },
  closing:
    "Remember: the goal is not to get AI to tell you the answer. The goal is to understand it well enough that you don't need to ask.",
};
