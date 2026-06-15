import * as THREE from "https://unpkg.com/three@0.164.1/build/three.module.js";

const levels = [
  {
    id: "variables",
    title: "变量：让数据有名字",
    xp: 80,
    color: "#d7ff39",
    copy: "变量是 Java 保存数据的基本方式。先写类型，再写名字，等号右边是放进去的值。零基础先记住一个模板：类型 变量名 = 值;",
    rules: [
      ["类型在前", "int 保存整数，String 保存文本，boolean 保存 true 或 false。"],
      ["名字在后", "变量名是你给数据贴的标签，例如 level、score、name。"],
      ["分号收尾", "Java 语句通常用 ; 结束。少写分号会编译失败。"]
    ],
    code: "public class Mission {\n  public static void main(String[] args) {\n    int level = 3;\n    String name = \"Ada\";\n    System.out.println(name + \" reaches \" + level);\n  }\n}",
    output: "Ada reaches 3",
    checks: [
      {
        question: "哪一行能创建一个整数变量 score，并保存 90？",
        options: ["score int = 90;", "int score = 90;", "String score = 90;"],
        answer: 1,
        explain: "整数用 int，变量名放在类型后面。"
      },
      {
        question: "String name = \"Ada\"; 里的 String 表示什么？",
        options: ["变量输出", "文件名", "变量类型"],
        answer: 2,
        explain: "String 是文本类型，表示这个变量保存一段文字。"
      },
      {
        question: "Java 语句通常用什么结束？",
        options: [":", ";", "."],
        answer: 1,
        explain: "大多数 Java 语句都要用分号结束。"
      }
    ]
  },
  {
    id: "conditions",
    title: "条件：让程序会判断",
    xp: 90,
    color: "#43f0ca",
    copy: "if 会检查一个条件。条件为 true 时执行大括号里的代码，为 false 时跳过。它是登录、通关、分数判定的基础。",
    rules: [
      ["条件写括号", "if 后面的判断要写在圆括号里。"],
      ["代码写花括号", "满足条件时执行花括号里的语句。"],
      ["比较产生布尔值", "score >= 60 的结果只能是 true 或 false。"]
    ],
    code: "public class Mission {\n  public static void main(String[] args) {\n    int score = 86;\n    if (score >= 60) {\n      System.out.println(\"pass\");\n    }\n  }\n}",
    output: "pass",
    checks: [
      {
        question: "score 为 86 时，score >= 60 的结果是什么？",
        options: ["false", "true", "86"],
        answer: 1,
        explain: "86 大于 60，所以判断结果是 true。"
      },
      {
        question: "if 条件为 false 时，大括号里的代码会怎样？",
        options: ["一定执行", "自动变成 true", "跳过"],
        answer: 2,
        explain: "if 只在条件为 true 时执行对应代码块。"
      },
      {
        question: "哪种写法表示“大于等于”？",
        options: [">=", "=>", "==>"],
        answer: 0,
        explain: "Java 中大于等于写作 >=。"
      }
    ]
  },
  {
    id: "loops",
    title: "循环：重复做一件事",
    xp: 95,
    color: "#ffc84a",
    copy: "for 循环适合做固定次数的重复任务。它包含起点、继续条件和每轮更新。看懂 i 的变化，就能看懂循环。",
    rules: [
      ["初始化", "int i = 1 表示从 1 开始。"],
      ["继续条件", "i <= 3 为 true 时继续循环。"],
      ["每轮更新", "i++ 表示每执行一轮后 i 加 1。"]
    ],
    code: "public class Mission {\n  public static void main(String[] args) {\n    for (int i = 1; i <= 3; i++) {\n      System.out.print(i);\n    }\n  }\n}",
    output: "123",
    checks: [
      {
        question: "for (int i = 1; i <= 3; i++) 会执行几次？",
        options: ["2 次", "3 次", "4 次"],
        answer: 1,
        explain: "i 依次是 1、2、3，共执行三次。"
      },
      {
        question: "i++ 的意思是什么？",
        options: ["打印 i", "i 变成 0", "i 加 1"],
        answer: 2,
        explain: "++ 是自增运算符，i++ 表示每轮结束后 i 增加 1。"
      },
      {
        question: "这段示例最终输出什么？",
        options: ["123", "111", "0123"],
        answer: 0,
        explain: "每轮 print 当前的 i，所以依次输出 1、2、3。"
      }
    ]
  },
  {
    id: "arrays",
    title: "数组：一排同类型数据",
    xp: 95,
    color: "#ff5a4d",
    copy: "数组能把多个同类型数据放在一起。Java 数组下标从 0 开始，第一个元素是 items[0]，第二个元素是 items[1]。",
    rules: [
      ["同一类型", "String[] 里每个元素都是 String。"],
      ["下标从 0 开始", "第一个元素不是 [1]，而是 [0]。"],
      ["用下标访问", "items[1] 取出第二个元素。"]
    ],
    code: "public class Mission {\n  public static void main(String[] args) {\n    String[] items = {\"book\", \"key\", \"chip\"};\n    System.out.println(items[1]);\n  }\n}",
    output: "key",
    checks: [
      {
        question: "String[] items 表示什么？",
        options: ["一个数字", "String 数组", "一个条件"],
        answer: 1,
        explain: "String[] 表示保存多个 String 的数组。"
      },
      {
        question: "items[0] 指向哪个元素？",
        options: ["key", "chip", "book"],
        answer: 2,
        explain: "数组下标从 0 开始，所以第一个元素是 book。"
      },
      {
        question: "items[1] 会输出什么？",
        options: ["book", "key", "chip"],
        answer: 1,
        explain: "下标 1 是第二个元素 key。"
      }
    ]
  },
  {
    id: "methods",
    title: "方法：把逻辑封装起来",
    xp: 110,
    color: "#b579ff",
    copy: "方法是一段可以重复调用的代码。参数是输入，return 是输出。学会方法后，程序会从一堆散乱语句变成可组合的能力。",
    rules: [
      ["参数是输入", "doubleIt(int n) 中 n 接收调用时传入的值。"],
      ["return 是结果", "return n * 2 会把计算结果交回调用处。"],
      ["调用会执行", "doubleIt(6) 会运行方法内部代码。"]
    ],
    code: "public class Mission {\n  static int doubleIt(int n) {\n    return n * 2;\n  }\n\n  public static void main(String[] args) {\n    System.out.println(doubleIt(6));\n  }\n}",
    output: "12",
    checks: [
      {
        question: "doubleIt(6) 中的 6 会传给谁？",
        options: ["类名 Mission", "参数 n", "System.out"],
        answer: 1,
        explain: "调用时的 6 会进入参数 n。"
      },
      {
        question: "return n * 2 的作用是什么？",
        options: ["创建数组", "判断条件", "返回计算结果"],
        answer: 2,
        explain: "return 会把方法的结果交回调用它的位置。"
      },
      {
        question: "示例输出结果是什么？",
        options: ["12", "6", "doubleIt"],
        answer: 0,
        explain: "n 是 6，n * 2 等于 12。"
      }
    ]
  },
  {
    id: "classes",
    title: "类与对象：创建自己的类型",
    xp: 130,
    color: "#f7f9f1",
    copy: "类是对象的蓝图。字段保存状态，方法定义行为，new 会根据类创建一个对象。Java 项目最终会由很多类协作完成。",
    rules: [
      ["类是蓝图", "class Hero 定义一种 Hero 类型。"],
      ["对象是实例", "new Hero() 创建一个真实可用的 Hero 对象。"],
      ["点号访问", "h.name 表示访问对象 h 的 name 字段。"]
    ],
    code: "public class Mission {\n  static class Hero {\n    String name = \"Ada\";\n  }\n\n  public static void main(String[] args) {\n    Hero h = new Hero();\n    System.out.println(h.name);\n  }\n}",
    output: "Ada",
    checks: [
      {
        question: "new Hero() 的作用是什么？",
        options: ["删除 Hero 类", "创建 Hero 对象", "把 name 改成数字"],
        answer: 1,
        explain: "new 会根据类创建对象。"
      },
      {
        question: "h.name 表示什么？",
        options: ["创建循环", "比较大小", "访问对象字段"],
        answer: 2,
        explain: "点号用于访问对象的字段或方法。"
      },
      {
        question: "类和对象的关系更接近哪一个？",
        options: ["蓝图和成品", "分数和判断", "数组和下标"],
        answer: 0,
        explain: "类像蓝图，对象是根据蓝图创建出来的实例。"
      }
    ]
  }
];

const storageKey = "java-flux-quest-v2";
const defaultProgress = {
  current: 0,
  completed: [],
  levels: {}
};

const saved = JSON.parse(localStorage.getItem(storageKey) || "null") || defaultProgress;
const state = {
  current: Math.min(saved.current || 0, levels.length - 1),
  completed: new Set(saved.completed || []),
  byLevel: saved.levels || {},
  quizIndex: 0,
  runDone: false,
  lastAnswerCorrect: null,
  activeRule: 0,
  notice: ""
};

for (const level of levels) {
  state.byLevel[level.id] ||= {
    correct: 0,
    attempts: 0,
    solved: [],
    firstTryMisses: []
  };
}

const els = {
  levelList: document.querySelector("#level-list"),
  totalProgressLabel: document.querySelector("#total-progress-label"),
  totalProgressFill: document.querySelector("#total-progress-fill"),
  rankLabel: document.querySelector("#rank-label"),
  xpLabel: document.querySelector("#xp-label"),
  levelKicker: document.querySelector("#level-kicker"),
  levelTitle: document.querySelector("#level-title"),
  nextStep: document.querySelector("#next-step"),
  lessonCopy: document.querySelector("#lesson-copy"),
  ruleGrid: document.querySelector("#rule-grid"),
  codeSnippet: document.querySelector("#code-snippet"),
  terminalText: document.querySelector("#terminal-text"),
  quizTitle: document.querySelector("#quiz-title"),
  masteryBadge: document.querySelector("#mastery-badge"),
  questionText: document.querySelector("#question-text"),
  answerGrid: document.querySelector("#answer-grid"),
  quizDots: document.querySelector("#quiz-dots"),
  feedback: document.querySelector("#feedback"),
  advanceLevel: document.querySelector("#advance-level"),
  levelMasteryLabel: document.querySelector("#level-mastery-label"),
  knowledgeCount: document.querySelector("#knowledge-count"),
  knowledgeList: document.querySelector("#knowledge-list"),
  fluidStatusText: document.querySelector("#fluid-status-text"),
  showHint: document.querySelector("#show-hint")
};

function levelProgress(level) {
  const progress = state.byLevel[level.id];
  const solved = new Set(progress.solved);
  return {
    solved,
    mastery: Math.round((solved.size / level.checks.length) * 100),
    complete: solved.size === level.checks.length
  };
}

function totalXp() {
  return levels.reduce((sum, level) => (state.completed.has(level.id) ? sum + level.xp : sum), 0);
}

function totalSolved() {
  return levels.reduce((sum, level) => sum + levelProgress(level).solved.size, 0);
}

function save() {
  localStorage.setItem(
    storageKey,
    JSON.stringify({
      current: state.current,
      completed: [...state.completed],
      levels: state.byLevel
    })
  );
}

function rankForCompleteCount(count) {
  if (count >= 6) return "Java 入门完成";
  if (count >= 4) return "对象前夜";
  if (count >= 2) return "语法起步";
  return "新手";
}

function isUnlocked(index) {
  return index === 0 || state.completed.has(levels[index - 1].id);
}

function currentLevel() {
  return levels[state.current];
}

function setCurrent(index) {
  if (!isUnlocked(index)) return;
  state.current = index;
  state.quizIndex = nextUnsolvedIndex(levels[index]);
  state.runDone = false;
  state.lastAnswerCorrect = null;
  state.activeRule = 0;
  state.notice = "";
  els.terminalText.textContent = "等待运行...";
  render();
  pulseFluid(levels[index].color, 0.7);
}

function nextUnsolvedIndex(level) {
  const solved = levelProgress(level).solved;
  const index = level.checks.findIndex((_, checkIndex) => !solved.has(checkIndex));
  return index === -1 ? 0 : index;
}

function renderLevelRail() {
  els.levelList.innerHTML = "";
  levels.forEach((level, index) => {
    const progress = levelProgress(level);
    const unlocked = isUnlocked(index);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "level-button";
    if (index === state.current) button.classList.add("current");
    if (progress.complete) button.classList.add("complete");
    button.disabled = !unlocked;
    button.innerHTML = `
      <span class="level-number">${progress.complete ? '<i data-lucide="check"></i>' : index + 1}</span>
      <span>
        <span class="level-title-small">${level.title}</span>
        <span class="level-meta">${unlocked ? `掌握度 ${progress.mastery}%` : "上一关通过后解锁"}</span>
      </span>
      <span class="level-state"><i data-lucide="${unlocked ? "chevron-right" : "lock"}"></i></span>
    `;
    button.addEventListener("click", () => setCurrent(index));
    els.levelList.appendChild(button);
  });
}

function renderProgress() {
  const completeCount = state.completed.size;
  const percent = Math.round((completeCount / levels.length) * 100);
  els.totalProgressLabel.textContent = `${completeCount} / ${levels.length}`;
  els.totalProgressFill.style.width = `${percent}%`;
  els.rankLabel.textContent = rankForCompleteCount(completeCount);
  els.xpLabel.textContent = `${totalXp()} XP`;
  els.knowledgeCount.textContent = `${totalSolved()} / ${levels.reduce((sum, level) => sum + level.checks.length, 0)}`;
}

function renderLesson() {
  const level = currentLevel();
  const progress = levelProgress(level);
  const currentQuestion = level.checks[state.quizIndex];

  els.levelKicker.textContent = `第 ${state.current + 1} 关 / ${levels.length}`;
  els.levelTitle.textContent = level.title;
  els.lessonCopy.textContent = level.copy;
  els.codeSnippet.textContent = level.code;
  els.ruleGrid.innerHTML = level.rules
    .map(
      ([title, body], index) => `
        <button class="rule-card${index === state.activeRule ? " active" : ""}" type="button" data-rule-index="${index}">
          <strong>${title}</strong>
          <span>${body}</span>
        </button>
      `
    )
    .join("");

  els.quizTitle.textContent = `掌握检查 ${Math.min(progress.solved.size + 1, level.checks.length)} / ${level.checks.length}`;
  els.masteryBadge.textContent = `掌握度 ${progress.mastery}%`;
  els.levelMasteryLabel.textContent = `${progress.mastery}%`;
  els.questionText.textContent = progress.complete ? "本关 3 个检查点已全部通过。" : currentQuestion.question;
  els.feedback.className = "feedback";
  els.feedback.textContent =
    state.notice ||
    (progress.complete
      ? "已通过本关。可以进入下一关，或重练本关巩固。"
      : state.runDone
        ? "选择一个答案。答对后会记录这个检查点的掌握。"
        : "先运行示例，再完成检查题。");

  renderAnswers(level, progress);
  renderQuizDots(level, progress);
  renderStepState(progress);
  renderAdvance(progress);
  bindRuleCards(level);
}

function renderAnswers(level, progress) {
  els.answerGrid.innerHTML = "";
  if (progress.complete) return;

  const check = level.checks[state.quizIndex];
  check.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.textContent = option;
    button.disabled = !state.runDone;
    button.addEventListener("click", () => answerQuestion(index));
    els.answerGrid.appendChild(button);
  });
}

function renderQuizDots(level, progress) {
  els.quizDots.innerHTML = "";
  level.checks.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.className = "quiz-dot";
    dot.textContent = index + 1;
    if (index === state.quizIndex && !progress.complete) dot.classList.add("current");
    if (progress.solved.has(index)) dot.classList.add("solved");
    els.quizDots.appendChild(dot);
  });
}

function bindRuleCards(level) {
  document.querySelectorAll(".rule-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.activeRule = Number(card.dataset.ruleIndex);
      const [title, body] = level.rules[state.activeRule];
      renderLesson();
      els.feedback.className = "feedback";
      els.feedback.textContent = `微课要点：${title}。${body}`;
      pulseFluid(level.color, 0.42);
    });
  });
}

function renderStepState(progress) {
  document.querySelectorAll(".step-chip").forEach((chip) => chip.classList.remove("active"));
  if (progress.complete) {
    document.querySelector('[data-step="clear"]').classList.add("active");
    els.nextStep.textContent = state.current === levels.length - 1 ? "已完成全部关卡" : "下一步：进入下一关";
  } else if (state.runDone) {
    document.querySelector('[data-step="quiz"]').classList.add("active");
    els.nextStep.textContent = "下一步：完成本题";
  } else {
    document.querySelector('[data-step="run"]').classList.add("active");
    els.nextStep.textContent = "下一步：运行示例";
  }
}

function renderAdvance(progress) {
  if (progress.complete) {
    els.advanceLevel.disabled = false;
    els.advanceLevel.classList.remove("locked");
    els.advanceLevel.innerHTML =
      state.current === levels.length - 1
        ? '<i data-lucide="badge-check"></i> 全部完成'
        : '<i data-lucide="arrow-right"></i> 进入下一关';
  } else {
    els.advanceLevel.disabled = true;
    els.advanceLevel.classList.add("locked");
    els.advanceLevel.innerHTML = '<i data-lucide="lock"></i> 先完成测验';
  }
}

function answerQuestion(index) {
  const level = currentLevel();
  const check = level.checks[state.quizIndex];
  const progress = state.byLevel[level.id];
  const buttons = [...document.querySelectorAll(".answer-button")];

  progress.attempts += 1;
  buttons.forEach((button) => {
    button.classList.remove("correct", "wrong");
    button.disabled = true;
  });

  if (index === check.answer) {
    buttons[index].classList.add("correct");
    if (!progress.solved.includes(state.quizIndex)) {
      progress.solved.push(state.quizIndex);
      progress.correct += 1;
    }
    els.feedback.className = "feedback success";
    els.feedback.textContent = `答对：${check.explain}`;
    state.notice = `已掌握第 ${state.quizIndex + 1} 个检查点：${check.explain}`;
    pulseFluid(level.color, 1.08);

    if (levelProgress(level).complete) {
      state.completed.add(level.id);
      state.notice = `本关通过：${check.explain}`;
      els.fluidStatusText.textContent = "本关核心稳定，下一关已解锁。";
      save();
      render();
      els.feedback.className = "feedback success";
      els.feedback.textContent = `本关通过：${check.explain}`;
      return;
    } else {
      setTimeout(() => {
        state.quizIndex = nextUnsolvedIndex(level);
        save();
        render();
      }, 650);
    }
  } else {
    buttons[index].classList.add("wrong");
    buttons[check.answer].classList.add("correct");
    if (!progress.firstTryMisses.includes(state.quizIndex)) progress.firstTryMisses.push(state.quizIndex);
    els.feedback.className = "feedback error";
    els.feedback.textContent = `暂未掌握：${check.explain} 重新读一遍代码后再选。`;
    state.notice = `暂未掌握：${check.explain} 重新读一遍代码后再选。`;
    pulseFluid("#ff5a4d", 0.82);
    setTimeout(() => {
      render();
    }, 1100);
  }

  save();
  renderLevelRail();
  renderProgress();
  renderKnowledgeList();
  renderAdvance(levelProgress(level));
}

function renderKnowledgeList() {
  els.knowledgeList.innerHTML = "";
  levels.forEach((level) => {
    const progress = levelProgress(level);
    const item = document.createElement("div");
    item.className = "knowledge-item";
    item.innerHTML = `
      <div class="knowledge-title">
        <strong>${level.title}</strong>
        <span>${progress.mastery}%</span>
      </div>
      <div class="mastery-track">
        <div class="mastery-fill" style="width: ${progress.mastery}%"></div>
      </div>
    `;
    els.knowledgeList.appendChild(item);
  });
}

function render() {
  renderLevelRail();
  renderProgress();
  renderLesson();
  renderKnowledgeList();
  if (window.lucide) window.lucide.createIcons();
  fluidUniforms.u_mastery.value = levelProgress(currentLevel()).mastery / 100;
}

document.querySelector("#run-code").addEventListener("click", () => {
  const level = currentLevel();
  state.runDone = true;
  state.notice = "示例已运行。现在可以答题，答对会记录掌握度。";
  els.terminalText.textContent = `javac Mission.java\njava Mission\n${level.output}`;
  els.fluidStatusText.textContent = "示例已运行。现在用测验确认是否真正掌握。";
  pulseFluid(level.color, 0.75);
  render();
});

document.querySelector("#copy-code").addEventListener("click", async () => {
  const level = currentLevel();
  try {
    await navigator.clipboard.writeText(level.code);
    els.feedback.className = "feedback success";
    els.feedback.textContent = "代码已复制。你可以粘贴到本地 Java 环境里试运行。";
  } catch {
    els.feedback.className = "feedback";
    els.feedback.textContent = "浏览器没有开放剪贴板权限，可以直接选中代码手动复制。";
  }
  pulseFluid(level.color, 0.38);
});

document.querySelector("#clear-output").addEventListener("click", () => {
  state.runDone = false;
  state.notice = "输出已清空。再次运行示例后才能继续答题。";
  els.terminalText.textContent = "等待运行...";
  render();
  els.feedback.className = "feedback";
  els.feedback.textContent = "输出已清空。再次运行示例后才能继续答题。";
});

els.showHint.addEventListener("click", () => {
  const level = currentLevel();
  const progress = levelProgress(level);
  if (progress.complete) {
    els.feedback.className = "feedback success";
    els.feedback.textContent = "本关已通过。可以进入下一关，或重练巩固。";
    return;
  }
  const [title, body] = level.rules[Math.min(state.activeRule, level.rules.length - 1)];
  els.feedback.className = "feedback";
  els.feedback.textContent = state.runDone
    ? `提示：回看“${title}”。${body}`
    : `先点“运行”看输出，再答题。微课提示：${body}`;
  pulseFluid(level.color, 0.34);
});

document.querySelectorAll(".step-chip").forEach((button) => {
  button.addEventListener("click", () => {
    const step = button.dataset.step;
    const progress = levelProgress(currentLevel());
    if (step === "learn") {
      scrollToSection(".lesson-copy");
      els.feedback.className = "feedback";
      els.feedback.textContent = "先读微课卡片。卡片可以点击，会显示对应要点。";
    }
    if (step === "run") {
      document.querySelector("#run-code").click();
      scrollToSection(".code-zone");
    }
    if (step === "quiz") {
      scrollToSection(".quiz-zone");
      if (!state.runDone && !progress.complete) {
        els.feedback.className = "feedback";
        els.feedback.textContent = "测验前必须先运行示例，这样能看到代码真实输出。";
      }
    }
    if (step === "clear") {
      scrollToSection(".stage-actions");
      els.feedback.className = progress.complete ? "feedback success" : "feedback";
      els.feedback.textContent = progress.complete ? "本关已达标，可以进入下一关。" : "还没有通关。需要先完成 3 个检查点。";
    }
  });
});

function scrollToSection(selector) {
  const target = document.querySelector(selector);
  if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelector("#retry-level").addEventListener("click", () => {
  const level = currentLevel();
  state.byLevel[level.id] = {
    correct: 0,
    attempts: 0,
    solved: [],
    firstTryMisses: []
  };
  state.completed.delete(level.id);
  for (let i = state.current + 1; i < levels.length; i++) {
    state.completed.delete(levels[i].id);
  }
  state.quizIndex = 0;
  state.runDone = false;
  state.notice = "";
  els.terminalText.textContent = "等待运行...";
  save();
  pulseFluid("#f7f9f1", 0.56);
  render();
});

document.querySelector("#advance-level").addEventListener("click", () => {
  const progress = levelProgress(currentLevel());
  if (!progress.complete) return;
  if (state.current < levels.length - 1) {
    setCurrent(state.current + 1);
  } else {
    els.fluidStatusText.textContent = "全部 Java 入门关卡已完成。";
    pulseFluid("#d7ff39", 1.2);
  }
});

document.querySelector("#reset-progress").addEventListener("click", () => {
  localStorage.removeItem(storageKey);
  state.current = 0;
  state.completed.clear();
  state.quizIndex = 0;
  state.runDone = false;
  state.notice = "";
  for (const level of levels) {
    state.byLevel[level.id] = {
      correct: 0,
      attempts: 0,
      solved: [],
      firstTryMisses: []
    };
  }
  els.terminalText.textContent = "等待运行...";
  save();
  pulseFluid("#43f0ca", 0.72);
  render();
});

const canvas = document.querySelector("#fluid-canvas");
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: false,
  preserveDrawingBuffer: true,
  powerPreference: "high-performance"
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2("#050706", 0.04);

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
camera.position.set(0, 0.1, 7.5);

const fluidUniforms = {
  u_time: { value: 0 },
  u_pulse: { value: 0.2 },
  u_mastery: { value: 0 },
  u_colorA: { value: new THREE.Color("#d7ff39") },
  u_colorB: { value: new THREE.Color("#43f0ca") },
  u_colorC: { value: new THREE.Color("#ff5a4d") }
};

const ambient = new THREE.AmbientLight("#d8ffe8", 0.26);
scene.add(ambient);

const keyLight = new THREE.PointLight("#d7ff39", 2.2, 24);
keyLight.position.set(2.4, 2.1, 3.2);
scene.add(keyLight);

const rimLight = new THREE.PointLight("#43f0ca", 1.7, 18);
rimLight.position.set(-3.4, -1.3, 3.8);
scene.add(rimLight);

const fluidMaterial = new THREE.ShaderMaterial({
  uniforms: fluidUniforms,
  transparent: true,
  depthWrite: false,
  vertexShader: `
    uniform float u_time;
    uniform float u_pulse;
    varying vec3 vNormal;
    varying vec3 vPos;

    float hash(vec3 p) {
      return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453);
    }

    float noise(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float n = mix(
        mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
            mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
        mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
            mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
        f.z);
      return n;
    }

    void main() {
      vNormal = normalize(normalMatrix * normal);
      float wave = noise(position * 2.2 + vec3(u_time * 0.55, -u_time * 0.35, u_time * 0.22));
      float ridge = sin(position.y * 7.0 + u_time * 1.45) * cos(position.x * 5.0 - u_time);
      vec3 displaced = position + normal * (wave * 0.72 + ridge * 0.12 + u_pulse * 0.18);
      vPos = displaced;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
    }
  `,
  fragmentShader: `
    precision highp float;
    uniform float u_time;
    uniform float u_pulse;
    uniform float u_mastery;
    uniform vec3 u_colorA;
    uniform vec3 u_colorB;
    uniform vec3 u_colorC;
    varying vec3 vNormal;
    varying vec3 vPos;

    void main() {
      vec3 viewDir = normalize(cameraPosition - vPos);
      float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.15);
      float veins = sin(vPos.x * 7.0 + vPos.y * 4.0 + u_time * 2.0) * 0.5 + 0.5;
      vec3 color = mix(u_colorB, u_colorA, veins * 0.75 + u_mastery * 0.35);
      color = mix(color, u_colorC, u_pulse * 0.12);
      color += fresnel * vec3(0.9, 1.0, 0.78);
      float alpha = 0.38 + fresnel * 0.5 + u_mastery * 0.16;
      gl_FragColor = vec4(color, alpha);
    }
  `
});

const fluidGroup = new THREE.Group();
scene.add(fluidGroup);

const blob = new THREE.Mesh(new THREE.IcosahedronGeometry(1.55, 72), fluidMaterial);
blob.scale.set(1.5, 1.08, 1.28);
fluidGroup.add(blob);

const innerBlob = new THREE.Mesh(
  new THREE.IcosahedronGeometry(1.03, 48),
  new THREE.MeshPhysicalMaterial({
    color: "#43f0ca",
    roughness: 0.08,
    metalness: 0.04,
    transmission: 0.38,
    transparent: true,
    opacity: 0.32,
    thickness: 0.9,
    emissive: "#153b32",
    emissiveIntensity: 0.5
  })
);
innerBlob.scale.set(1.15, 0.82, 1.05);
fluidGroup.add(innerBlob);

const ringMaterial = new THREE.MeshBasicMaterial({
  color: "#d7ff39",
  transparent: true,
  opacity: 0.26,
  blending: THREE.AdditiveBlending,
  depthWrite: false
});

for (let i = 0; i < 4; i++) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.0 + i * 0.28, 0.012, 12, 180), ringMaterial.clone());
  ring.rotation.x = Math.PI / 2.4 + i * 0.28;
  ring.rotation.y = i * 0.7;
  ring.material.opacity = 0.22 - i * 0.025;
  fluidGroup.add(ring);
}

const particleGeometry = new THREE.BufferGeometry();
const particleCount = 1400;
const positions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i++) {
  const radius = 2.0 + Math.random() * 3.3;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
  positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.62;
  positions[i * 3 + 2] = radius * Math.cos(phi) * 0.58;
}
particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

const particles = new THREE.Points(
  particleGeometry,
  new THREE.PointsMaterial({
    color: "#d7ff39",
    size: 0.018,
    transparent: true,
    opacity: 0.52,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  })
);
scene.add(particles);

function pulseFluid(color, force = 0.7) {
  fluidUniforms.u_colorA.value.set(color);
  fluidUniforms.u_pulse.value = Math.max(fluidUniforms.u_pulse.value, force);
}

function resize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  fluidGroup.position.x = width > 1180 ? 2.5 : 0.35;
  fluidGroup.position.y = width > 780 ? 0.1 : -0.4;
  fluidGroup.scale.setScalar(width > 780 ? 1 : 0.72);
}

window.addEventListener("resize", resize);
window.addEventListener("pointermove", (event) => {
  const x = event.clientX / window.innerWidth - 0.5;
  const y = event.clientY / window.innerHeight - 0.5;
  fluidGroup.rotation.y = x * 0.36;
  fluidGroup.rotation.x = y * 0.2;
});

let last = performance.now();
function animate(now) {
  const delta = Math.min((now - last) / 1000, 0.05);
  last = now;
  fluidUniforms.u_time.value += delta;
  fluidUniforms.u_pulse.value += (0.14 - fluidUniforms.u_pulse.value) * 0.045;

  fluidGroup.rotation.y += delta * 0.16;
  blob.rotation.z += delta * 0.09;
  innerBlob.rotation.y -= delta * 0.14;
  particles.rotation.y += delta * 0.025;
  particles.rotation.x = Math.sin(now * 0.00018) * 0.16;

  keyLight.intensity = 1.9 + fluidUniforms.u_pulse.value * 1.5;
  rimLight.intensity = 1.4 + fluidUniforms.u_mastery.value * 1.1;

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

resize();
render();
animate(performance.now());
