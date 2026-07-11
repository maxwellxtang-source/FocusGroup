const applicationMc = [
  {
    number: 1,
    stem: "In the double-slit experiment, electrons fired one at a time build up an interference pattern over many shots — demonstrating wave behavior. A physicist proposes testing whether gravity causes the collapse by running the experiment in a zero-gravity environment. The interference pattern is identical to Earth. A second physicist then places a detector at one slit; the pattern vanishes immediately. Which pair of conclusions is most precisely supported by these two results together?",
    options: {
      A: "Wave-particle duality is confirmed; the observer effect causes collapse through gravitational interaction with the measurement device",
      B: "Wave-particle duality is confirmed; wave function collapse is triggered by entanglement with the detector's state, not by any physical force including gravity",
      C: "Superposition is confirmed; the Copenhagen interpretation is proven correct because the pattern vanishes only when a conscious observer checks the detector",
      D: "Wave-particle duality is confirmed; decoherence caused by environmental interaction with the detector destroys the interference, which is functionally equivalent to the observer effect",
    },
  },
  {
    number: 2,
    stem: "A student reads about Schrödinger's cat and concludes: 'The thought experiment proves that quantum superposition applies to macroscopic objects — cats really can be simultaneously alive and dead.' A physicist responds that this misunderstands Schrödinger's intent. Which response most precisely captures what Schrödinger was actually arguing?",
    options: {
      A: "Schrödinger was arguing that quantum mechanics is incomplete — superposition cannot apply to cats, so the theory needs a hidden variable to determine outcomes before measurement",
      B: "Schrödinger was using the cat as a reductio ad absurdum — the thought experiment shows that applying quantum superposition logic literally to macroscopic objects produces results that cannot be right, exposing an unresolved gap in the theory rather than proving cats are in superposition",
      C: "Schrödinger was arguing that the Many Worlds interpretation is correct — both outcomes occur, just in separate branches, so the cat is alive in one universe and dead in another",
      D: "Schrödinger was demonstrating that the act of observation by a conscious being is what collapses the wave function — the cat's fate is undetermined until a human opens the box",
    },
  },
  {
    number: 3,
    stem: "The Heisenberg Uncertainty Principle is often explained using the 'gamma ray microscope' thought experiment: to locate an electron precisely, you must hit it with a short-wavelength photon, which transfers large momentum and disturbs the particle. A physicist argues this explanation, while historically important, is fundamentally incomplete. Which objection is most precise?",
    options: {
      A: "The gamma ray microscope only applies to position-momentum uncertainty; it fails to account for energy-time uncertainty, which has no disturbance-based explanation",
      B: "The disturbance account explains why measurement creates uncertainty but not why position and momentum cannot simultaneously have definite values before any measurement occurs — the uncertainty is a mathematical property of quantum states themselves, not of the act of measuring them",
      C: "Short-wavelength photons cannot exist at the precision required, making the thought experiment physically impossible and therefore not a valid explanation of the principle",
      D: "The explanation is circular — photons also obey the uncertainty principle, so using photon momentum to explain electron momentum uncertainty assumes what it is trying to prove",
    },
  },
  {
    number: 4,
    stem: "A quantum computing engineer explains that her qubits must be kept at temperatures near absolute zero and isolated from all vibration, electromagnetic noise, and air molecules. She says that even tiny environmental interactions would 'destroy the computation.' The most precise explanation of why environmental isolation is necessary is:",
    options: {
      A: "The observer effect — any environmental particle that interacts with a qubit constitutes a measurement, collapsing its superposition and destroying the quantum information",
      B: "Decoherence — environmental interactions entangle the qubit's quantum state with an enormous number of environmental degrees of freedom, spreading the superposition across the environment and making it effectively irreversible, eliminating the quantum interference needed for computation",
      C: "The uncertainty principle — thermal energy from the environment introduces momentum uncertainty that makes the qubit's position state undefined, preventing precise gate operations",
      D: "Wave-particle duality — at higher temperatures, qubits behave as particles rather than waves, losing the interference properties that make quantum computation possible",
    },
  },
  {
    number: 5,
    stem: "Bell's theorem rules out local hidden variable theories. Which of the following findings, if experimentally confirmed, would most directly undermine Bell's conclusion — that is, which result would constitute genuine evidence for a local hidden variable theory?",
    options: {
      A: "Entangled particles showing correlations weaker than quantum mechanics predicts when measured at very large distances",
      B: "The discovery that the random number generators used to choose measurement settings in Bell tests were subtly correlated, creating a loophole in which particles could have 'known' in advance what setting they would face",
      C: "A demonstration that wave function collapse happens at a specific physical scale between electrons and everyday objects",
      D: "Evidence that measurement outcomes in one location influence outcomes at another location faster than the speed of light",
    },
  },
  {
    number: 6,
    stem: "Which of the following scenarios does NOT primarily illustrate the uncertainty principle — that is, where the limitation on knowledge is NOT fundamentally due to the conjugate variable relationship between position and momentum?",
    options: {
      A: "An electron confined to an atomic nucleus would require energy so large it would be ejected — so electrons cannot be localized inside nuclei",
      B: "A photon passed through a narrow slit spreads into a diffraction pattern — the more precisely the slit defines the photon's position, the wider the spread of directions it can travel",
      C: "A quantum computer qubit entangled with its environment loses coherence faster than an isolated qubit — the more environmental interactions, the less predictable the qubit's state",
      D: "A wave packet representing a particle with very well-defined momentum must be spread across a large region of space — localizing it would require adding many different frequency components",
    },
  },
];

const applicationShort = [
  {
    number: 7,
    prompt:
      "Decoherence and the observer effect are often confused. Construct an original scenario that shows both operating in the same situation but doing different things. Explain precisely what each concept accounts for that the other does not — not what they are, but what explanatory work each is doing in your specific scenario.",
    wordLimit: 80,
    maxScore: 2,
  },
  {
    number: 8,
    prompt:
      "The Many Worlds and Copenhagen interpretations make identical experimental predictions. A classmate argues they must therefore be saying the same thing. Construct the most precise objection to this — identify one specific, concrete claim about physical reality that the two interpretations disagree on, and explain why that disagreement cannot be resolved by any experiment.",
    wordLimit: 80,
    maxScore: 2,
  },
];

const synthesisMc = [
  {
    number: 1,
    stem: "An experiment sends entangled photons to two detectors separated by 1,200 kilometers. The detectors are programmed to choose their measurement settings using random number generators. The results show correlations that violate Bell's inequality. A critic argues the results could still be explained by local hidden variables if the random number generators were somehow not truly random — if their outputs were influenced by a common cause originating before the experiment. This objection is known as the 'freedom of choice' loophole. Which response most precisely assesses its significance?",
    options: {
      A: "The loophole is trivial — true randomness is achievable in principle so the objection has no practical force",
      B: "The loophole is significant and cannot be closed by any experiment — any physical process used to generate settings could in principle be correlated with a common cause, making Bell test results permanently underdetermined by local realism",
      C: "The loophole is significant but has been experimentally addressed by using astronomical light sources billions of light-years apart to choose measurement settings — any common cause would have to predate the universe, making the loophole metaphysically rather than physically meaningful",
      D: "The loophole undermines Bell's theorem entirely — if settings cannot be guaranteed free, correlation data cannot distinguish quantum entanglement from local hidden variables",
    },
  },
  {
    number: 2,
    stem: "The Copenhagen interpretation says the wave function collapses upon measurement. The Many Worlds interpretation says it never collapses. A physicist proposes a third option: the wave function is not a description of physical reality at all, but merely a mathematical tool for predicting measurement probabilities — there is nothing 'out there' corresponding to superposition. This view, sometimes called QBism or quantum Bayesianism, implies:",
    options: {
      A: "There is no measurement problem — if the wave function is just a probability tool, 'collapse' is simply updating a probability estimate, not a physical event",
      B: "Entanglement cannot be real — if the wave function is not physical, correlations between distant particles have no physical explanation",
      C: "The uncertainty principle is a statement about our ignorance rather than about nature — with better instruments we could in principle measure position and momentum simultaneously",
      D: "Many Worlds is the correct interpretation — if the wave function is not physical, parallel universes are the only remaining explanation for apparent randomness",
    },
  },
  {
    number: 3,
    stem: "A physicist claims that decoherence solves the measurement problem — that once a quantum system has decohered into its environment, the superposition has effectively collapsed and we can treat the system as classical. The strongest objection to this claim is:",
    options: {
      A: "Decoherence is too slow to account for the speed of apparent wave function collapse in laboratory measurements",
      B: "Decoherence explains why quantum interference becomes undetectable but does not explain why a single branch is experienced — the global wave function remains in superposition across all branches of the environment, and selecting one outcome still requires an explanation that decoherence cannot provide",
      C: "Decoherence requires the environment to be perfectly quantum mechanical, but large environments inevitably behave classically, creating a circular argument",
      D: "The objection is invalid — decoherence does solve the measurement problem by showing that all but one outcome becomes negligibly probable after environmental interaction",
    },
  },
  {
    number: 4,
    stem: "Quantum mechanics is profoundly successful — its predictions have been confirmed to more than ten decimal places in some cases. Yet physicists disagree sharply about what the theory means. A philosopher argues: 'The fact that quantum mechanics works perfectly but physicists cannot agree on what it says about reality is evidence that scientific success does not require a true description of nature — only accurate predictions.' Which response most precisely engages with this argument?",
    options: {
      A: "The philosopher is wrong — the success of quantum mechanics proves that the Copenhagen interpretation, which makes no claims about reality, is the correct interpretation",
      B: "The philosopher is identifying a genuine tension in the philosophy of science: instrumentalism holds that theories need only predict correctly, while scientific realism holds they must also describe what is real. Quantum mechanics is unusually powerful evidence for instrumentalism precisely because its predictive success seems decoupled from any agreed account of what is physically happening",
      C: "The philosopher is wrong — physicists do agree on what quantum mechanics says; they only disagree on philosophical interpretations that have no scientific content",
      D: "The argument proves too much — by the same reasoning, the success of Newtonian mechanics before relativity would show that false theories can be completely successful, which is well-established and uncontroversial",
    },
  },
  {
    number: 5,
    stem: "Which of the following scenarios does NOT illustrate the uncertainty principle as a fundamental feature of quantum states — that is, where the limitation on simultaneous knowledge is NOT due to the conjugate variable relationship?",
    options: {
      A: "An electron's position is measured very precisely by passing it through a narrow aperture; its subsequent momentum is found to be highly uncertain, spreading across a wide range of directions",
      B: "A particle's energy cannot be measured with arbitrary precision in an arbitrarily short time — the shorter the measurement window, the larger the energy uncertainty",
      C: "A quantum system entangled with a measuring device cannot have its original quantum state fully reconstructed after measurement, because the entanglement has spread information into the device irreversibly",
      D: "A radio wave with a very precise frequency must be spread out over a long duration in time — a sharp pulse in time necessarily contains a wide spread of frequencies",
    },
  },
];

const synthesisShort = [
  {
    number: 6,
    prompt:
      "The observer effect and decoherence are both invoked to explain why quantum systems appear to lose their quantum properties. Construct a specific original scenario where using the wrong explanation — applying decoherence when the observer effect is the correct account, or vice versa — would lead to a meaningfully wrong prediction or conclusion. Explain exactly where the wrong explanation fails.",
    wordLimit: 80,
    maxScore: 3,
  },
  {
    number: 7,
    prompt:
      "A student argues that the Many Worlds interpretation should be rejected on the grounds that it is unfalsifiable — unobservable parallel universes cannot be tested. Construct the strongest possible version of this objection using precise philosophical language, then explain what a defender of Many Worlds would say about the role of falsifiability as a criterion for scientific theories. Do not just say 'falsifiability isn't the only criterion' — explain specifically what criterion Many Worlds satisfies instead.",
    wordLimit: 100,
    maxScore: 3,
  },
  {
    number: 8,
    prompt:
      "A quantum computer is being designed to factor very large numbers exponentially faster than any classical computer. The engineer explains it will use superposition and entanglement across hundreds of qubits. Identify every quantum mechanics concept from this course that is relevant to why this is possible, every concept relevant to why it is difficult to build, and explain the specific tension between them. Do not just list the concepts — explain the role each plays and why the concepts that make quantum computing powerful are exactly the same ones that make it fragile.",
    wordLimit: 150,
    maxScore: 3,
  },
];

const readingTitle = "The Strange World Beneath the Surface: An Introduction to Quantum Mechanics";

const readingSections = [
  {
    body: "In 1905, Albert Einstein explained the photoelectric effect — light hitting a metal surface knocking electrons loose — by proposing that light travels not as a continuous wave but as discrete packets called photons. This was strange. Light had been firmly established as a wave. And yet here was Einstein saying it also behaved like a particle. This tension was the opening crack in what would become quantum mechanics: the theory governing how the universe works at the smallest scales, and one of the most successful and deeply unsettling scientific theories ever developed.",
  },
  {
    heading: "System 1 and System 2",
    body: "Before examining quantum mechanics directly, it helps to understand why its conclusions feel so wrong. Kahneman's work on human thinking proposed that cognition operates through two systems. System 1 is fast, automatic, and unconscious — it generates intuitions instantly. System 2 is slow and deliberate. Quantum mechanics violates nearly every System 1 intuition built up through everyday experience of the macroscopic world. Accepting its conclusions requires sustained System 2 effort against automatic resistance. This is not a sign that the theory is wrong — it is a sign that human intuition evolved for a scale where quantum effects are invisible.",
  },
  {
    heading: "Wave-Particle Duality",
    body: "Classical physics divided the world cleanly: waves spread out and interfere; particles travel in straight lines. Quantum mechanics demolished this division.\nThe double-slit experiment makes the point vividly. Fire electrons one at a time at a barrier with two slits. Classical logic predicts two bands — tiny bullets. Instead, an interference pattern emerges: the signature of a wave passing through both slits simultaneously. The electron went through both at once.\nPlace a detector at one slit to record which path the electron took. The interference pattern vanishes immediately. Two bands appear. The act of determining which path the electron took destroyed the wave behavior entirely. This is wave-particle duality: quantum objects exhibit wave behavior when unobserved and particle behavior when measured. What they are between measurements is a question physics has not settled.",
  },
  {
    heading: "Superposition",
    body: "Before measurement, a quantum system exists in a combination of all possible states simultaneously. An electron's spin is not 'up' or 'down' until measured — in a precise mathematical sense, it is both. This is not a statement about ignorance. The electron does not secretly have a definite spin that we don't know. It genuinely has no definite spin state until measurement forces it to produce one. The wave function assigns probabilities to each possible outcome without specifying which will occur.\nSchrödinger's cat exposes the strangeness. A cat in a sealed box is linked to a radioactive atom: if the atom decays, a detector triggers, releasing poison. The atom is in superposition — decayed and not decayed — until measured. By quantum logic, so is the cat: alive and dead simultaneously until the box is opened. Schrödinger proposed this not to describe a real experiment but to highlight what he considered an absurdity in applying quantum logic to macroscopic objects. The thought experiment exposed a genuine unresolved question: at what scale does quantum behavior give way to the classical world we observe? We still do not have a complete answer.",
  },
  {
    heading: "The Measurement Problem and the Observer Effect",
    body: "When a quantum system is measured, its superposition collapses to a single definite state — wave function collapse. This is one of the most debated processes in all of physics.\nThe observer effect is the unavoidable fact that measuring a quantum system disturbs it. To locate an electron, you must interact with it — fire a photon at it. That interaction transfers energy and changes its state. This is not an instrument limitation. Quantum systems cannot be passively observed.\nThis raises a disturbing question: what counts as a measurement? Does a detector count? Does a human need to be involved? The Copenhagen interpretation — dominant for most of the 20th century — essentially said: don't ask. The mathematics works; worry about philosophy on your own time. The Many Worlds interpretation takes the question seriously: the wave function never collapses. Instead, every possible outcome occurs in a branching parallel universe. These interpretations make identical experimental predictions, which means no experiment can currently tell us which is correct.",
  },
  {
    heading: "The Heisenberg Uncertainty Principle",
    body: "There is a fundamental limit to how precisely certain pairs of physical properties can be known simultaneously. The most important pair is position and momentum. The more precisely you pin down position, the less precisely you can know momentum — and vice versa. This is not about measurement error. Better instruments would not help. The uncertainty is built into nature.\nThe reason is mathematical: position and momentum are conjugate variables — related through a Fourier transform, which means a wave with a precise frequency (well-defined momentum) must be spread out in space, while a wave precisely localized in space must contain a broad spread of frequencies (poorly defined momentum). The uncertainty is a consequence of what waves fundamentally are, not of how we measure them.\nOne consequence: a particle confined to a very small space cannot be at rest. If it were, its momentum would be exactly zero — perfectly known. But perfectly known momentum means completely unknown position. The only consistent solution is that confined particles always carry minimum energy called zero-point energy. This is why electrons do not spiral into atomic nuclei: the uncertainty principle forbids the localization that would require.",
  },
  {
    heading: "Quantum Entanglement",
    body: "Einstein's most powerful objection came in a 1935 paper with Podolsky and Rosen. When two particles interact and separate, quantum mechanics predicts measuring one instantly affects what we know about the other, regardless of distance. Einstein called this 'spooky action at a distance' and argued it proved quantum mechanics was missing something — hidden variables determining outcomes in advance.\nHe was wrong. John Bell devised a mathematical test in the 1960s distinguishing hidden variable theories from genuine quantum entanglement. The key concept is locality: a particle's behavior should only be influenced by things in its immediate vicinity, traveling no faster than light. Experiments since the 1970s have confirmed correlations between entangled particles are stronger than any local hidden variable theory allows. Entanglement is real and it is nonlocal. It does not allow faster-than-light communication — measurement outcomes are random, and the correlation only becomes visible when results are compared through ordinary channels.",
  },
  {
    heading: "Decoherence: Why the Quantum World Stays Hidden",
    body: "If quantum superposition is real, why don't we see cats that are alive and dead? The answer most physicists accept is decoherence. Real quantum systems are never truly isolated. An electron in a laboratory interacts constantly with air molecules, photons, and the walls of its chamber. Each interaction entangles the electron's quantum state with the environment's quantum state. The superposition does not disappear — it spreads across an exponentially large number of environmental particles, becoming effectively impossible to detect or reverse. The interference between quantum states washes out. What remains looks, for all practical purposes, like a classical probability distribution.\nDecoherence explains why quantum effects are hard to observe at macroscopic scales. But it is not a complete solution to the measurement problem. It explains why superpositions become unobservable — it does not explain why measurement produces a single definite outcome rather than a superposition of observer states. The wave function in the decoherence picture has not collapsed — it has spread into the environment. Why we experience one outcome rather than many remains genuinely unresolved.",
  },
];

module.exports = {
  key: "QM",
  label: "Quantum Mechanics",
  readingTitle,
  readingSections,
  application: {
    mc: applicationMc,
    short: applicationShort,
    answerKey: { 1: "B", 2: "B", 3: "B", 4: "B", 5: "B", 6: "C" },
  },
  synthesis: {
    mc: synthesisMc,
    short: synthesisShort,
    answerKey: { 1: "C", 2: "A", 3: "B", 4: "B", 5: "C" },
  },
};
