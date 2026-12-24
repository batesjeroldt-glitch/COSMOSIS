type Frame = {
  id: string;
  name: string;
  summary: string;
  tags: string[];
  sourceUrl: string;
};

type MirrorComponent = {
  name: string;
  value: string;
};

type DuelMode = "assumptions" | "overlooking" | "contradiction" | "decision";
type DuelMove = { label: string; text: string };
type DuelMessage = { role: "user" | "assistant"; text: string; moves?: DuelMove[] };

export const MAX_COMPARE_ITEMS = 3;

export function canAddComparisonSelection(selectedIds: readonly string[]): boolean {
  return selectedIds.length < MAX_COMPARE_ITEMS;
}

export const FRAMES: Frame[] = [
  {
    id: "butterfly-effect",
    name: "The Butterfly Effect",
    summary:
      "A concept frame for tracing sensitivity, consequence, and change through connected conditions.",
    tags: ["causality", "sensitivity", "emergence"],
    sourceUrl: "https://app.notion.com/p/0b3790e3e19d8374a88a81df39175801",
  },
  {
    id: "lao-tzu",
    name: "Lao Tzu",
    summary:
      "A source frame for studying harmony, effort, resistance, and the cost of forcing outcomes.",
    tags: ["flow", "balance", "non-forcing"],
    sourceUrl: "https://app.notion.com/p/52f790e3e19d8288a5c7815c98df6765",
  },
  {
    id: "mary-shelley",
    name: "Mary Shelley",
    summary:
      "A literary frame for examining creation, responsibility, isolation, and the consequences of capability.",
    tags: ["creation", "responsibility", "otherness"],
    sourceUrl: "https://app.notion.com/p/aac790e3e19d828f8c5601c5dac56e35",
  },
  {
    id: "mutual-aid",
    name: "Mutual Aid",
    summary:
      "A social frame for examining cooperation, interdependence, and how people keep one another alive.",
    tags: ["cooperation", "survival", "reciprocity"],
    sourceUrl: "https://app.notion.com/p/4bb790e3e19d8201847701877f669527",
  },
  {
    id: "odin",
    name: "Odin",
    summary:
      "A mythic frame for studying knowledge, sacrifice, uncertainty, and the price of seeing further.",
    tags: ["knowledge", "sacrifice", "fate"],
    sourceUrl: "https://app.notion.com/p/57d790e3e19d830c9994813ddff38e73",
  },
  {
    id: "scientific-method",
    name: "The Scientific Method",
    summary:
      "A method frame for testing claims, learning from error, and separating evidence from interpretation.",
    tags: ["evidence", "testing", "correction"],
    sourceUrl: "https://app.notion.com/p/7ca790e3e19d83918c7601e650a6f390",
  },
  {
    id: "serendipity",
    name: "Serendipity",
    summary:
      "A discovery frame for examining unplanned variance, attention, and the possibility inside accident.",
    tags: ["chance", "attention", "discovery"],
    sourceUrl: "https://app.notion.com/p/941790e3e19d83cf9f25816b479f634d",
  },
  {
    id: "sun-tzu",
    name: "Sun Tzu",
    summary:
      "A strategic frame for studying position, information, timing, conflict, and indirect action.",
    tags: ["strategy", "position", "timing"],
    sourceUrl: "https://app.notion.com/p/900790e3e19d825f8cf781f96e3ec5fc",
  },
  {
    id: "cosmosis",
    name: "COSMOSIS",
    summary:
      "An orientation frame for reality, consciousness, agency, ethics, care, and preserving future choice.",
    tags: ["reality", "agency", "correction"],
    sourceUrl: "https://app.notion.com/p/d91790e3e19d82699550818e6534d7fb",
  },
  {
    id: "thomas-jefferson",
    name: "Thomas Jefferson",
    summary:
      "A political frame for examining liberty, self-government, contradiction, and the distance between ideals and institutions.",
    tags: ["liberty", "governance", "contradiction"],
    sourceUrl: "https://app.notion.com/p/02c790e3e19d83cfbd2a8176220270d0",
  },
];

export const QUESTIONS = [
  "What makes you decide what is true in the world?",
  "What do you feel you actually have control of in your life?",
  "How do you see yourself in relation to others?",
  "What do you expect from others?",
  "What makes a person good?",
  "Why do you think suffering exists in the world?",
  "What gives life meaning for you?",
  "What do you see your life headed towards?",
];

export function buildMirrorComponents(answers: readonly string[]): MirrorComponent[] {
  const answer = (number: number): string => (answers[number - 1] ?? "").trim();
  const recorded = (number: number): string => answer(number) || "No answer recorded.";
  return [
    { name: "Premises", value: recorded(1) },
    {
      name: "Lens",
      value: `Possible reading from your answers: ${answer(1) || answer(2) || "Not enough material yet."}`,
    },
    { name: "Identity", value: recorded(3) },
    { name: "Values and Charge", value: recorded(5) },
    { name: "Epistemics", value: recorded(1) },
    {
      name: "Strategy and Defense",
      value: `${answer(2) || "No answer recorded."} ${answer(4)}`.trim(),
    },
    { name: "Dynamics", value: recorded(6) },
    { name: "Horizon", value: recorded(8) },
    { name: "Anchors", value: recorded(7) },
  ];
}

const SELF_BUILD_ID = "self-build";
const SELF_BUILD_NAME = "My Frame";
const SELF_BUILD_SUMMARY =
  "A personal frame mirrored from your eight answers. This remains editable and provisional.";
const SELF_BUILD_TAGS = ["your words", "correction", "future choice"];
const COMPARE_PROMPT = "What would this frame make visible here?";

const MODE_LABELS: Record<DuelMode, string> = {
  assumptions: "Challenge my assumptions",
  overlooking: "Show me what I may be overlooking",
  contradiction: "Explore a contradiction",
  decision: "Test this Frame against a decision",
};

const MODE_QUESTIONS: Record<DuelMode, string> = {
  assumptions: "What are you treating as obvious before you have tested it?",
  overlooking: "What possibility becomes harder to see when this Frame is doing the looking?",
  contradiction:
    "What would it mean to hold both sides of this tension without choosing too quickly?",
  decision:
    "What does this Frame make easier to choose, and what might it make harder to notice?",
};

const $ = <T extends HTMLElement>(id: string): T | null =>
  document.getElementById(id) as T | null;

function makeElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function setHidden(element: HTMLElement | null, hidden: boolean): void {
  if (element) element.hidden = hidden;
}

function makeLink(text: string, href: string, className?: string): HTMLAnchorElement {
  const link = makeElement("a", className, text);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function downloadJson(filename: string, value: unknown): boolean {
  try {
    const blob = new Blob([JSON.stringify(value, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const anchor = makeElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.hidden = true;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  } catch {
    return false;
  }
}

async function shareText(
  title: string,
  text: string,
): Promise<"shared" | "copied" | "unavailable" | "cancelled"> {
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title, text });
      return "shared";
    } catch (error: unknown) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return "cancelled";
      }
      // A failed platform share may still be handed off through the clipboard.
    }
  }
  try {
    if (!navigator.clipboard?.writeText) return "unavailable";
    await navigator.clipboard.writeText(text);
    return "copied";
  } catch {
    return "unavailable";
  }
}

export function initFramesPage(): void {
  const grid = $("frame-grid");
  const count = $("selection-count");
  const compareButton = $("compare-button") as HTMLButtonElement | null;
  const compareSection = $("compare");
  const compareGrid = $("compare-grid");
  const clearCompare = $("clear-compare") as HTMLButtonElement | null;
  const startBuild = $("start-build") as HTMLButtonElement | null;
  const buildShell = $("build-shell");
  const questionCard = $("question-card");
  const mirrorCard = $("mirror-card");
  const builtCard = $("built-card");
  const questionText = $("question-text");
  const answerInput = $("answer-input") as HTMLTextAreaElement | null;
  const buildStep = $("build-step");
  const progressBar = $("build-progress-bar");
  const nextQuestion = $("next-question") as HTMLButtonElement | null;
  const backQuestion = $("back-question") as HTMLButtonElement | null;
  const editAnswers = $("edit-answers") as HTMLButtonElement | null;
  const confirmBuild = $("confirm-build") as HTMLButtonElement | null;
  const mirrorGrid = $("mirror-grid");
  const compareBuilt = $("compare-built") as HTMLButtonElement | null;
  const saveBuilt = $("save-built") as HTMLButtonElement | null;
  const shareBuilt = $("share-built") as HTMLButtonElement | null;
  const buildShareMessage = $("build-share-message");
  const startDuel = $("start-duel") as HTMLButtonElement | null;
  const duelCard = $("duel-card");
  const duelFrameSummary = $("duel-frame-summary");
  const duelMessages = $("duel-messages");
  const duelInput = $("duel-input") as HTMLTextAreaElement | null;
  const duelForm = $("duel-form") as HTMLFormElement | null;
  const duelStatus = $("duel-status");
  const duelModeLabel = $("duel-mode-label");
  const endDuel = $("end-duel") as HTMLButtonElement | null;
  const saveDuel = $("save-duel") as HTMLButtonElement | null;
  const shareDuel = $("share-duel") as HTMLButtonElement | null;
  const startReflection = $("start-reflection") as HTMLButtonElement | null;
  const reflection = $("reflection");
  const reflectionForm = $("reflection-form") as HTMLFormElement | null;
  const reflectionMessage = $("reflection-message");

  if (!grid) return;

  const selectedIds: string[] = [];
  const answers = QUESTIONS.map(() => "");
  const duelTranscript: DuelMessage[] = [];
  let questionIndex = 0;
  let mirrorComponents: MirrorComponent[] = [];
  let currentDuelMode: DuelMode = "assumptions";
  let duelStarted = false;

  const selfBuildAsFrame = (): Frame => ({
    id: SELF_BUILD_ID,
    name: SELF_BUILD_NAME,
    summary: SELF_BUILD_SUMMARY,
    tags: SELF_BUILD_TAGS,
    sourceUrl: "",
  });

  const selectedFrames = (): Frame[] =>
    selectedIds
      .map((id) =>
        id === SELF_BUILD_ID ? selfBuildAsFrame() : FRAMES.find((frame) => frame.id === id),
      )
      .filter((frame): frame is Frame => frame !== undefined);

  const updateSelectionUi = (): void => {
    if (count) count.textContent = `${selectedIds.length} selected`;
    if (compareButton) compareButton.disabled = selectedIds.length < 2;
    grid.querySelectorAll<HTMLInputElement>("input[data-frame-id]").forEach((input) => {
      const isSelected = selectedIds.includes(input.dataset.frameId ?? "");
      input.checked = isSelected;
      input.disabled = !isSelected && selectedIds.length >= MAX_COMPARE_ITEMS;
      const card = input.closest(".frame-card");
      card?.classList.toggle("selected", isSelected);
    });
  };

  const renderLibrary = (): void => {
    grid.replaceChildren();
    FRAMES.forEach((frame, index) => {
      const card = makeElement("article", "frame-card");
      const top = makeElement("div", "frame-card-top");
      const orbit = makeElement("span", "frame-orbit", String(index + 1).padStart(2, "0"));
      orbit.setAttribute("aria-hidden", "true");
      top.append(orbit);
      const label = makeElement("label", "select-frame");
      const checkbox = makeElement("input");
      checkbox.type = "checkbox";
      checkbox.dataset.frameId = frame.id;
      checkbox.setAttribute("aria-label", `Select ${frame.name} for comparison`);
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          if (!canAddComparisonSelection(selectedIds)) {
            checkbox.checked = false;
            return;
          }
          if (!selectedIds.includes(frame.id)) selectedIds.push(frame.id);
        } else {
          const selectedIndex = selectedIds.indexOf(frame.id);
          if (selectedIndex >= 0) selectedIds.splice(selectedIndex, 1);
        }
        updateSelectionUi();
      });
      label.append(checkbox, document.createTextNode(" Select"));
      top.append(label);
      const heading = makeElement("h3", undefined, frame.name);
      const summary = makeElement("p", undefined, frame.summary);
      const tags = makeElement("span", "frame-tags", frame.tags.join(" · "));
      const source = makeLink("Study source page", frame.sourceUrl);
      const arrow = makeElement("span", undefined, " ↗");
      arrow.setAttribute("aria-hidden", "true");
      source.append(arrow);
      card.append(top, heading, summary, tags, source);
      grid.append(card);
    });
    updateSelectionUi();
  };

  const renderComparison = (): void => {
    if (!compareGrid) return;
    compareGrid.replaceChildren();
    selectedFrames().forEach((frame) => {
      const card = makeElement("article", "compare-card");
      const id = makeElement("span", "tiny-label", frame.id.toUpperCase());
      const heading = makeElement("h3", undefined, frame.name);
      const summary = makeElement("p", undefined, frame.summary);
      const promptBox = makeElement("div", "compare-prompts");
      promptBox.append(
        makeElement("span", undefined, "What this frame foregrounds"),
        makeElement("strong", undefined, frame.tags[0] ?? ""),
        makeElement("span", undefined, "What to ask next"),
        makeElement("strong", undefined, COMPARE_PROMPT),
      );
      card.append(id, heading, summary, promptBox);
      compareGrid.append(card);
    });
    setHidden(compareSection, selectedIds.length < 2);
  };

  const makeMirrorComponents = (): MirrorComponent[] => buildMirrorComponents(answers);

  const renderMirror = (): void => {
    if (!mirrorGrid) return;
    mirrorGrid.replaceChildren();
    mirrorComponents.forEach((component, index) => {
      const card = makeElement("div");
      const title = makeElement("small", undefined, `${index + 1}. ${component.name}`);
      const editor = makeElement("textarea");
      editor.value = component.value;
      editor.rows = 4;
      editor.setAttribute("aria-label", `Edit ${component.name} reflection`);
      editor.addEventListener("input", () => {
        component.value = editor.value;
      });
      card.append(title, editor, makeElement("small", undefined, "Provisional reading · correct this"));
      mirrorGrid.append(card);
    });
  };

  const showQuestion = (): void => {
    setHidden(questionCard, false);
    setHidden(mirrorCard, true);
    setHidden(builtCard, true);
    if (questionText) questionText.textContent = QUESTIONS[questionIndex] ?? "";
    if (answerInput) {
      answerInput.value = answers[questionIndex] ?? "";
      answerInput.classList.remove("needs-answer");
      answerInput.setCustomValidity("");
      answerInput.setAttribute("aria-label", `Answer to question ${questionIndex + 1}`);
    }
    if (buildStep) buildStep.textContent = `Question ${questionIndex + 1} of ${QUESTIONS.length}`;
    if (progressBar) {
      (progressBar as HTMLElement).style.width = `${((questionIndex + 1) / QUESTIONS.length) * 100}%`;
    }
    if (backQuestion) backQuestion.disabled = questionIndex === 0;
    if (nextQuestion) {
      const label = questionIndex === QUESTIONS.length - 1 ? "Review my Frame" : "Continue";
      const arrow = makeElement("span", undefined, "→");
      arrow.setAttribute("aria-hidden", "true");
      nextQuestion.replaceChildren(document.createTextNode(`${label} `), arrow);
    }
  };

  const openMirror = (): void => {
    mirrorComponents = makeMirrorComponents();
    setHidden(questionCard, true);
    setHidden(mirrorCard, false);
    setHidden(builtCard, true);
    if (progressBar) (progressBar as HTMLElement).style.width = "100%";
    renderMirror();
  };

  const ensureSelfBuildSelected = (): void => {
    if (selectedIds.includes(SELF_BUILD_ID)) return;
    while (selectedIds.length >= MAX_COMPARE_ITEMS) selectedIds.shift();
    selectedIds.push(SELF_BUILD_ID);
    updateSelectionUi();
  };

  const selfBuildData = (): object => ({
    created: "locally in this browser",
    privacy: "No personal identification information included. This file was not sent to or stored by the site.",
    questions: QUESTIONS.map((question, index) => ({
      question,
      answer: answers[index],
    })),
  });

  const selfBuildShareText = (): string => {
    return [
      "My Frame · Build Thyself",
      "",
      ...QUESTIONS.map((question, index) => `${question}\n${answers[index] || "(No answer recorded)"}`),
      "",
      "Built privately in Framework Literacy. No personal identification information included.",
    ].join("\n");
  };

  const renderDuelFrame = (): void => {
    if (!duelFrameSummary) return;
    duelFrameSummary.replaceChildren();
    mirrorComponents.forEach((component) => {
      const item = makeElement("div");
      item.append(
        makeElement("span", undefined, component.name),
        makeElement("p", undefined, component.value),
      );
      duelFrameSummary.append(item);
    });
  };

  const renderDuelMessage = (message: DuelMessage): void => {
    if (!duelMessages) return;
    const bubble = makeElement("div", `duel-message ${message.role}`);
    if (message.role === "user") {
      bubble.append(makeElement("span", "tiny-label", "You"));
      bubble.append(makeElement("p", undefined, message.text));
    } else {
      bubble.append(makeElement("span", "tiny-label", "Your Frame"));
      (message.moves ?? []).forEach(({ label, text }) => {
        const move = makeElement("div", "duel-move");
        move.append(makeElement("span", undefined, label), makeElement("p", undefined, text));
        bubble.append(move);
      });
    }
    duelMessages.append(bubble);
    duelMessages.scrollTop = duelMessages.scrollHeight;
  };

  const initializeDuel = (): void => {
    if (!duelStarted) {
      duelStarted = true;
      const moves: DuelMove[] = [
        { label: "Mirror", text: "Your Frame is ready to be questioned without being treated as final." },
        { label: "Question", text: "What would you like to examine first?" },
        { label: "Correction", text: "Tell me when a reading does not fit. The Frame can be revised." },
      ];
      const welcome: DuelMessage = {
        role: "assistant",
        text: moves.map(({ label, text }) => `${label}: ${text}`).join("\n"),
        moves,
      };
      duelTranscript.push(welcome);
      renderDuelMessage(welcome);
    }
    if (duelModeLabel) duelModeLabel.textContent = MODE_LABELS[currentDuelMode];
    document.querySelectorAll<HTMLButtonElement>("[data-duel-mode]").forEach((button) => {
      const active = button.dataset.duelMode === currentDuelMode;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    renderDuelFrame();
  };

  const duelExport = (): object => ({
    created: "locally in this browser",
    privacy: "This duel was not sent to or stored by the site unless you explicitly shared it.",
    mode: currentDuelMode,
    transcript: duelTranscript.map(({ role, text }) => ({ role, content: text })),
  });

  renderLibrary();
  if (answerInput) {
    answerInput.addEventListener("input", () => {
      answers[questionIndex] = answerInput.value;
      answerInput.classList.remove("needs-answer");
      answerInput.setCustomValidity("");
    });
  }

  compareButton?.addEventListener("click", () => {
    renderComparison();
    setHidden(compareSection, false);
    compareSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  clearCompare?.addEventListener("click", () => {
    selectedIds.splice(0, selectedIds.length);
    updateSelectionUi();
    renderComparison();
    setHidden(compareSection, true);
    $("library")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  startBuild?.addEventListener("click", () => {
    startBuild.closest(".self-build-intro")?.classList.add("started");
    setHidden(buildShell, false);
    setHidden(questionCard, false);
    setHidden(mirrorCard, true);
    setHidden(builtCard, true);
    questionIndex = 0;
    showQuestion();
    buildShell?.scrollIntoView({ behavior: "smooth", block: "start" });
    answerInput?.focus();
  });

  nextQuestion?.addEventListener("click", () => {
    if (!answerInput) return;
    answers[questionIndex] = answerInput.value;
    if (!answerInput.value.trim()) {
      answerInput.classList.add("needs-answer");
      answerInput.setCustomValidity("Please enter an answer before continuing.");
      answerInput.reportValidity();
      return;
    }
    answerInput.setCustomValidity("");
    if (questionIndex < QUESTIONS.length - 1) {
      questionIndex += 1;
      showQuestion();
      answerInput.focus();
    } else {
      openMirror();
      mirrorCard?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });

  backQuestion?.addEventListener("click", () => {
    if (questionIndex === 0 || !answerInput) return;
    answers[questionIndex] = answerInput.value;
    questionIndex -= 1;
    showQuestion();
    answerInput.focus();
  });

  editAnswers?.addEventListener("click", () => {
    questionIndex = 0;
    showQuestion();
    answerInput?.focus();
  });

  confirmBuild?.addEventListener("click", () => {
    ensureSelfBuildSelected();
    renderComparison();
    setHidden(questionCard, true);
    setHidden(mirrorCard, true);
    setHidden(builtCard, false);
    builtCard?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  compareBuilt?.addEventListener("click", () => {
    ensureSelfBuildSelected();
    renderComparison();
    setHidden(compareSection, false);
    compareSection?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  saveBuilt?.addEventListener("click", () => {
    const saved = downloadJson("my-frame-framework-literacy.json", selfBuildData());
    if (buildShareMessage) {
      buildShareMessage.textContent = saved
        ? "A JSON copy was downloaded to your device. Nothing was saved to this site."
        : "The device download could not be started in this browser.";
    }
  });

  shareBuilt?.addEventListener("click", () => {
    void shareText("My Frame · Build Thyself", selfBuildShareText()).then((result) => {
      if (!buildShareMessage) return;
      const status: Record<typeof result, string> = {
        shared: "Shared from your device. Nothing was stored here.",
        copied: "Copied to your clipboard. Nothing was stored here.",
        unavailable: "Sharing and clipboard access are unavailable in this browser.",
        cancelled: "Sharing was not completed. Your Frame remains only on this device.",
      };
      buildShareMessage.textContent = status[result];
    });
  });

  startDuel?.addEventListener("click", () => {
    duelTranscript.splice(0, duelTranscript.length);
    duelMessages?.replaceChildren();
    duelStarted = false;
    if (duelInput) {
      duelInput.value = "";
      duelInput.setCustomValidity("");
    }
    if (duelStatus) duelStatus.textContent = "";
    initializeDuel();
    setHidden(duelCard, false);
    duelCard?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    duelInput?.focus();
  });

  document.querySelectorAll<HTMLButtonElement>("[data-duel-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      const mode = button.dataset.duelMode;
      if (mode === "assumptions" || mode === "overlooking" || mode === "contradiction" || mode === "decision") {
        currentDuelMode = mode;
        if (duelModeLabel) duelModeLabel.textContent = MODE_LABELS[currentDuelMode];
        document.querySelectorAll<HTMLButtonElement>("[data-duel-mode]").forEach((modeButton) => {
          const active = modeButton.dataset.duelMode === currentDuelMode;
          modeButton.classList.toggle("active", active);
          modeButton.setAttribute("aria-pressed", String(active));
        });
      }
    });
  });

  duelForm?.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    if (!duelInput) return;
    const thought = duelInput.value.trim();
    if (!thought) {
      duelInput.setCustomValidity("Please enter a thought before sending it to the duel.");
      duelInput.reportValidity();
      return;
    }
    duelInput.setCustomValidity("");
    const userMessage: DuelMessage = { role: "user", text: thought };
    duelTranscript.push(userMessage);
    renderDuelMessage(userMessage);

    const firstAnswer = answers.find((answer) => answer.trim().length > 0)?.trim() ?? "the commitments you have described";
    const moves: DuelMove[] = [
      { label: "Mirror", text: `You brought: “${thought}”` },
      {
        label: "Possible tension",
        text: `Your answers begin from ${firstAnswer}. That may be useful here, but it may also shape what counts as a satisfying response.`,
      },
      { label: "Question", text: MODE_QUESTIONS[currentDuelMode] },
      { label: "Correction", text: "Is this a useful reading, or am I forcing a pattern?" },
    ];
    const assistantMessage: DuelMessage = {
      role: "assistant",
      text: moves.map(({ label, text }) => `${label}: ${text}`).join("\n"),
      moves,
    };
    duelTranscript.push(assistantMessage);
    renderDuelMessage(assistantMessage);
    duelInput.value = "";
    if (duelStatus) duelStatus.textContent = "This exchange is held in memory for this page session.";
  });

  endDuel?.addEventListener("click", () => {
    setHidden(duelCard, true);
    setHidden(builtCard, false);
    builtCard?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  saveDuel?.addEventListener("click", () => {
    const saved = downloadJson("my-frame-duel.json", duelExport());
    if (duelStatus) {
      duelStatus.textContent = saved
        ? "A JSON copy was downloaded to your device. Nothing was saved to this site."
        : "The device download could not be started in this browser.";
    }
  });

  shareDuel?.addEventListener("click", () => {
    const share = [
      "My Frame · Duel Mode",
      `Mode: ${MODE_LABELS[currentDuelMode]}`,
      "",
      ...duelTranscript.map(({ role, text }) => `${role.toUpperCase()}: ${text}`),
    ].join("\n");
    void shareText("My Frame · Duel Mode", share).then((result) => {
      if (!duelStatus) return;
      const status: Record<typeof result, string> = {
        shared: "Reflection shared from your device.",
        copied: "Reflection copied to your clipboard.",
        unavailable: "Sharing and clipboard access are unavailable in this browser.",
        cancelled: "Sharing was not completed. The duel remains on this device.",
      };
      duelStatus.textContent = status[result];
    });
  });

  startReflection?.addEventListener("click", () => {
    setHidden(reflection, false);
    reflection?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  reflectionForm?.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    const values = new FormData(reflectionForm);
    const labels: Record<string, string> = {
      landed: "How Framework Literacy landed",
      noticed: "Noticing my own interpretation",
      mirror: "Whether the mirror felt accurate and useful",
      feedback: "What clicked, what did not, and what would you change?",
    };
    const lines = Array.from(values.entries()).map(([key, value]) => {
      const label = labels[key] ?? key;
      return `${label}: ${String(value)}`;
    });
    const query = new URLSearchParams({
      subject: "Framework Literacy reflection",
      body: lines.join("\n\n"),
    });
    if (reflectionMessage) {
      reflectionMessage.textContent = "Your email app should open with the reflection addressed to buildthyself@muse.ai.";
    }
    window.location.href = `mailto:buildthyself@muse.ai?${query.toString()}`;
  });
}
