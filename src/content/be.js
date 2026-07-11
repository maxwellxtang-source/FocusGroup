const applicationMc = [
  {
    number: 1,
    stem: "Elena bought her apartment for $480,000 in 2021. The market has since dropped; comparable units now sell for $360,000. She has received three offers around $370,000 and rejected them all, listing instead at $510,000 — above even her original purchase price. Her estate agent points out she paid $30,000 in renovations that added minimal market value. Which pair of concepts most completely explains her pricing behavior?",
    options: {
      A: "Sunk cost fallacy + endowment effect — the renovation costs and ownership together inflate her valuation above any market signal",
      B: "Anchoring + endowment effect — the $480,000 purchase price anchors her sense of value, and ownership inflates her subjective valuation beyond that anchor",
      C: "Loss aversion + anchoring — selling below $480,000 would confirm a loss she cannot accept, and that purchase price is acting as a floor anchor",
      D: "Prospect theory + sunk cost fallacy — she is in the loss domain relative to purchase price and therefore risk-seeking, compounded by renovation costs she cannot mentally write off",
    },
  },
  {
    number: 2,
    stem: "A company has been developing a new product for four years at a cost of $18M. An internal analysis now shows the product will generate only $6M in lifetime revenue — a clear net loss. The board votes to continue development for one more year at a cost of $4M, arguing the project 'just needs more time.' The CEO privately believes this is a mistake but goes along with the vote. Which explanation is most precise?",
    options: {
      A: "Sunk cost fallacy — the $18M already spent is driving continued investment even though it cannot affect future returns",
      B: "Loss aversion — stopping now would make the $18M loss real and final, so the board continues to avoid confirming it",
      C: "The endowment effect — the team has built the product and now overvalues it because they own it",
      D: "Reference dependence — the board is evaluating the $6M return relative to the $18M investment rather than in absolute terms",
    },
  },
  {
    number: 3,
    stem: "A pharmaceutical company runs two clinical trial recruitment campaigns for the same drug. Campaign A states: 'Patients who take this medication have a 76% chance of significant symptom improvement.' Campaign B states: 'Without this medication, 76% of patients with your condition will continue to experience significant symptoms.' Both statements describe identical statistical outcomes. Campaign B generates substantially more trial sign-ups. The most precise explanation is:",
    options: {
      A: "Anchoring — '76%' lands differently when attached to a negative outcome, pulling patients toward enrollment",
      B: "Loss aversion activated by framing — Campaign B frames the status quo as an ongoing loss rather than framing treatment as a potential gain, making inaction feel costlier",
      C: "Reference dependence — Campaign B shifts the reference point from the current state to a recovered state, making the gap feel like a loss",
      D: "The endowment effect — patients feel they already own their current health state and resist the framing that implies they are losing it",
    },
  },
  {
    number: 4,
    stem: "Prospect theory predicts that a person's willingness to accept risk changes depending on whether they are in the gain or loss domain. Which of the following scenarios provides the clearest evidence AGAINST this prediction — a case where the theory would be disconfirmed?",
    options: {
      A: "A person who just won $2,000 gambling immediately bets all of it again on a long-shot, preferring risk even in the gain domain",
      B: "A person who has lost $3,000 in investments refuses a bet with positive expected value, preferring certainty even in the loss domain",
      C: "A person behaves identically whether they frame a decision as a potential gain or a potential loss of the same amount",
      D: "A person becomes more risk-averse after experiencing a significant financial loss rather than more risk-seeking",
    },
  },
  {
    number: 5,
    stem: "After a heated salary negotiation, a candidate accepts $87,000 — significantly above the company's initial offer of $72,000 but below the $95,000 she planned to request. She did not state her target of $95,000 at any point. The hiring manager opened by saying the budget range for the role was '$68,000–$75,000.' Which explanation most precisely accounts for the final outcome?",
    options: {
      A: "Loss aversion — the candidate feared losing the offer by asking for $95,000 and compromised",
      B: "Anchoring — the $68,000–$75,000 range set a reference frame that pulled the candidate's effective ask downward from her planned $95,000, even though she did not consciously accept it as a constraint",
      C: "Reference dependence — the candidate evaluated $87,000 as a gain relative to $72,000 rather than a loss relative to $95,000",
      D: "Endowment effect — once the candidate had mentally 'accepted' the job during the negotiation, she overvalued keeping the offer relative to pushing for her actual number",
    },
  },
  {
    number: 6,
    stem: "Which of the following scenarios does NOT primarily involve the endowment effect — that is, where the overvaluation of something is NOT mainly driven by ownership?",
    options: {
      A: "A founder refuses to sell her company at a price three independent valuations confirm is fair market value",
      B: "A collector demands twice what buyers will pay for a baseball card he was randomly given at an event",
      C: "An investor continues funding a startup he co-founded despite two consecutive years of losses, convinced the market will eventually recognize its value",
      D: "An employee declines a transfer to an identical role at a higher salary because it would mean giving up her current team and office",
    },
  },
];

const applicationShort = [
  {
    number: 7,
    prompt:
      "Describe a real decision where the sunk cost fallacy was the primary driver. Identify what the sunk cost was, what rational analysis would have recommended, and what specific psychological mechanism caused the irrational choice. Do not just say 'the person continued because of past investment' — explain why past investment psychologically compelled continuation.",
    wordLimit: 80,
    maxScore: 2,
  },
  {
    number: 8,
    prompt:
      "A friend claims loss aversion and risk aversion are the same thing. Construct a specific scenario that proves they are not — where someone simultaneously exhibits loss aversion AND risk-seeking behavior. Explain what each concept is predicting in your scenario and why they diverge.",
    wordLimit: 80,
    maxScore: 2,
  },
];

const synthesisMc = [
  {
    number: 1,
    stem: "A researcher studying behavioral economics finds that participants who are told their endowment effect experiment involves coffee mugs show the standard 2:1 valuation gap between sellers and buyers. When the same experiment is run with a difficult-to-acquire limited-edition item participants had actively sought, the gap nearly disappears. Which interpretation of this finding most precisely challenges the standard endowment effect explanation?",
    options: {
      A: "The endowment effect is stronger for ordinary items than for valued ones, contradicting the loss aversion explanation",
      B: "The finding suggests the endowment effect may partly reflect uncertainty about market value rather than loss aversion — when participants already know how much they want the item, arbitrary ownership adds less psychological weight",
      C: "The finding shows that the endowment effect only applies when items are randomly assigned, not when people choose them",
      D: "Loss aversion is stronger for rare items, so the gap should increase — the finding is therefore anomalous and weakens the entire framework",
    },
  },
  {
    number: 2,
    stem: "A government is considering two pension policies. Policy A automatically enrolls all workers and requires active opt-out. Policy B offers a $200 incentive to workers who actively enroll. A behavioral economist predicts Policy A will produce higher enrollment. A classical economist predicts Policy B will produce higher enrollment because it offers a concrete financial benefit. Subsequent data shows Policy A wins by a wide margin. Which claim does this most directly support?",
    options: {
      A: "Loss aversion — workers under Policy A fear losing the pension they technically already have",
      B: "The endowment effect — workers under Policy A feel they own their enrollment and will not give it up",
      C: "Default effects driven by status quo bias and loss aversion together outperform financial incentives in changing behavior — the psychological cost of actively opting out exceeds the psychological benefit of a $200 reward",
      D: "Anchoring — the default enrollment figure anchors workers' sense of what is normal, making the $200 feel inadequate by comparison",
    },
  },
  {
    number: 3,
    stem: "Loss aversion predicts that people hold losing investments too long. But research also shows that investors sometimes engage in 'tax loss harvesting' — deliberately selling losing investments at year-end to generate a tax deduction, then immediately repurchasing similar assets. This behavior seems to contradict loss aversion. The most accurate characterization is:",
    options: {
      A: "Tax loss harvesting disproves loss aversion — if people were truly loss-averse, they would never voluntarily realize a loss",
      B: "Tax loss harvesting is consistent with loss aversion if investors reframe the sale as 'gaining a tax benefit' rather than 'realizing a loss' — the reference point shifts from the asset's performance to the tax calendar, making the psychological cost of the loss feel smaller",
      C: "Tax loss harvesting shows that loss aversion is purely irrational and disappears when people have financial expertise",
      D: "The behavior demonstrates System 2 overriding System 1 — deliberate tax planning eliminates the automatic loss aversion response",
    },
  },
  {
    number: 4,
    stem: "A behavioral economist is asked to design a public health campaign to reduce obesity. She proposes framing the campaign around potential weight gain rather than potential weight loss — 'without exercise, the average adult gains 8 pounds per year' rather than 'regular exercise helps you lose weight.' A critic argues this approach is manipulative because it exploits a cognitive bias rather than providing honest information. The strongest defense of the economist's approach is:",
    options: {
      A: "Loss-framed messages are more accurate than gain-framed ones because obesity is genuinely a loss of health",
      B: "Both framings describe the same statistical reality — the choice of framing is inevitable, and choosing the more effective frame is no more manipulative than choosing which true facts to emphasize; the question is not whether to use framing but which frame to use",
      C: "Exploiting cognitive biases is acceptable when the outcome is beneficial, because the ends justify the means in public health",
      D: "Loss aversion evolved to protect humans from genuine threats, so activating it in health contexts is simply aligning the message with natural psychology",
    },
  },
  {
    number: 5,
    stem: "Behavioral economics has documented that people frequently make decisions that classical economics would label irrational. A philosopher argues: 'These findings do not show people are irrational — they show that classical economics has the wrong model of rationality. People are optimizing for real psychological goods like avoiding regret, maintaining identity, and preserving relationships — they are just optimizing for things the model ignores.' Which response most precisely engages with this argument?",
    options: {
      A: "The philosopher is wrong — behavioral economics defines irrationality objectively through expected utility violations, which are independent of what people value",
      B: "The philosopher identifies a genuine unresolved tension: if loss aversion reflects a real preference for avoiding the psychological pain of loss rather than a miscalculation, it may be rational by a broader definition. The debate turns on whether rationality should be defined by consistency with expected utility theory or by whether preferences — however formed — are satisfied",
      C: "The philosopher is right — behavioral economics has been systematically misinterpreted, and all apparent biases are actually rational optimizations under constraints",
      D: "The philosopher confuses rationality with self-interest — behavioral economics shows people fail to maximize their own stated preferences, which is irrational by any reasonable standard",
    },
  },
];

const synthesisShort = [
  {
    number: 6,
    prompt:
      "Construct a single scenario where loss aversion and the sunk cost fallacy are simultaneously operating but making conflicting predictions about what the person will do. Explain what each predicts separately, identify which wins, and explain why. The scenario must be original and specific enough that a vague answer about 'not wanting to lose' would be clearly insufficient.",
    wordLimit: 80,
    maxScore: 3,
  },
  {
    number: 7,
    prompt:
      "Behavioral economics is sometimes criticized as being unfalsifiable — any behavior can be explained after the fact by picking the right combination of biases. Construct the strongest version of this critique using specific examples from the concepts you have studied, then explain what a behavioral economist would have to do differently to make the field genuinely testable.",
    wordLimit: 100,
    maxScore: 3,
  },
  {
    number: 8,
    prompt:
      "A person is three years into a PhD program in a field she now realizes she does not enjoy and has poor job prospects in. She does not quit. Identify every behavioral economics concept operating in this decision — not just the most obvious one — explain the specific role each is playing, rank them by how much influence you think each has, and explain what a person who fully understood all of them would do differently.",
    wordLimit: 150,
    maxScore: 3,
  },
];

const readingTitle =
  "Why We Are Not as Rational as We Think: An Introduction to Behavioral Economics";

const readingSections = [
  {
    body: "For most of the 20th century, economists assumed people are rational — that when facing a decision, humans weigh costs and benefits and choose whatever maximizes their self-interest. This model, Homo economicus, produced elegant theory. It also turned out to be largely wrong about how people actually behave.\nIn the 1970s, Israeli psychologists Daniel Kahneman and Amos Tversky began publishing findings that would upend the field. Rather than theorizing about how people should decide, they ran experiments to observe how people actually do — and found that human judgment follows predictable, consistent patterns of error. Understanding those patterns is the project of behavioral economics.",
  },
  {
    heading: "System 1 and System 2",
    body: "Kahneman's later work proposed that human thinking operates through two systems. System 1 is fast, automatic, and largely unconscious — it generates intuitions and snap judgments without effort and cannot be switched off. System 2 is slow, deliberate, and effortful — used for complex decisions. It tires quickly and is often lazy. Most cognitive biases are products of System 1, operating before conscious reasoning has a chance to intervene. This is why knowing about a bias rarely immunizes you against it.",
  },
  {
    heading: "The Anchoring Effect",
    body: "In a classic experiment, Kahneman and Tversky spun a rigged wheel — landing on either 10 or 65 — then asked: what percentage of African countries are in the United Nations? Those who saw 65 guessed significantly higher than those who saw 10, despite knowing the number was random and irrelevant.\nThis is anchoring: the tendency to rely too heavily on the first piece of information encountered. The mechanism is insufficient adjustment — people start from the anchor and adjust toward a plausible answer, but stop too early. Expert real estate appraisers give different valuations for identical properties depending on listing price. Judges give longer sentences after rolling a high number on a die. Salary negotiations are dominated by whoever names a figure first. Because anchoring operates through System 1, awareness reduces it slightly but does not eliminate it.",
  },
  {
    heading: "Loss Aversion",
    body: "A coin flip: win $150 on heads, lose $100 on tails. Expected value is positive. Most people refuse. The pain of losing $100 is psychologically roughly twice as powerful as the pleasure of gaining $100. This asymmetry is loss aversion — one of the most replicated findings in behavioral science.\nLoss aversion explains why investors hold losing stocks longer than analysis justifies — selling makes the loss real and final. It explains why loss-framed messages consistently outperform gain-framed equivalents: 'this plan will cost you $300 per year' changes behavior more than 'this plan could save you $300 per year,' even though the statements are mathematically identical. Loss aversion is not the same as risk aversion — someone can be strongly loss-averse while being risk-seeking in specific contexts, as Prospect Theory explains.",
  },
  {
    heading: "Prospect Theory",
    body: "In 1979, Kahneman and Tversky published Prospect Theory as a formal replacement for classical utility theory. Three key claims:\n1. Reference dependence: Outcomes are experienced as gains or losses relative to a reference point — not in absolute terms. A $5,000 bonus feels like a windfall to someone expecting nothing and like a loss to someone expecting $8,000.\n2. Asymmetric value function: The psychological curve for losses is steeper than for gains. Losing $100 hurts more than gaining $100 feels good. This formalizes loss aversion mathematically.\n3. Risk preference reversal: In the domain of gains, people are risk-averse — they prefer a certain gain over a gamble with equal expected value. In the domain of losses, the preference reverses: people become risk-seeking, preferring a gamble to a certain loss. This means the same person can simultaneously be risk-averse and loss-averse depending on their current position.\nThe third point is widely misunderstood. It does not merely say people dislike losing. It says that once you are already losing, you will take risks you would never consider from a position of strength. This pattern appears in military strategy, medical decisions under pressure, and personal finance. It is consistent enough to be predicted.",
  },
  {
    heading: "The Sunk Cost Fallacy",
    body: "Classical economics is unambiguous: past costs that cannot be recovered are irrelevant to future decisions. If you have spent $10M on a project and cannot recoup it, that $10M should have zero influence on whether to continue. Only future expected costs and benefits should matter.\nPeople almost universally violate this. The sunk cost fallacy is the tendency to continue a failing course of action because of resources already invested — time, money, emotion. The fallacy persists largely because of its relationship to loss aversion: stopping makes a past investment a real, confirmed, final loss. Continuing preserves the possibility of recovery. A critical distinction: if past investment has generated genuine knowledge or capabilities that improve future expected value, continuing can be rational. The fallacy occurs specifically when the only argument for persistence is the cost already paid.",
  },
  {
    heading: "The Endowment Effect",
    body: "People value things more highly simply because they own them. In a classic experiment, participants randomly given a coffee mug demanded roughly twice as much to sell it as others were willing to pay to buy it — despite the mug being identical. The endowment effect is loss aversion applied to ownership: once something is mine, parting with it activates the pain of loss.\nThis explains the stickiness of free trial subscriptions — after 30 days, cancelling feels like losing something rather than declining to purchase something. Homeowners routinely overprice their properties. Negotiators are reluctant to return concessions they have been given. Workers resist wage cuts far more than they resist equivalent failures to receive raises, even though the net financial outcome is the same.",
  },
  {
    heading: "Critiques and Limits",
    body: "Several behavioral economics findings have failed to replicate reliably. Loss aversion appears significantly weaker in some East Asian cultural contexts, raising questions about universality. Some economists argue that behaviors labeled irrational often reflect rational responses to real constraints — limited information, computational limits, social pressures — that classical models fail to model. These critiques do not invalidate the field, but they mean behavioral economics is a contested research program, not a settled body of fact.",
  },
];

module.exports = {
  key: "BE",
  label: "Behavioral Economics",
  readingTitle,
  readingSections,
  application: {
    mc: applicationMc,
    short: applicationShort,
    answerKey: { 1: "C", 2: "B", 3: "B", 4: "B", 5: "B", 6: "C" },
  },
  synthesis: {
    mc: synthesisMc,
    short: synthesisShort,
    answerKey: { 1: "C", 2: "C", 3: "B", 4: "B", 5: "B" },
  },
};
