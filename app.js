const demoFiles = [
  { name: "MVP范围说明.pdf", type: "PDF", time: "今天 09:12" },
  { name: "会前聊天摘录.txt", type: "TXT", time: "今天 09:18" },
];

let meetings = [
  {
    id: 1,
    title: "视频会议助手 MVP 评审",
    projectName: "MeetPilot 产品化",
    time: "2026-05-18 10:00",
    tags: ["MVP", "产品设计", "会前"],
    summary: "确定视频会议助手首版以会前准备、会后提取和历史检索为主线，先用 mock AI 完成闭环。",
    decisions: ["MVP 阶段暂不做真实日历同步。", "真实模型接口预留到下一阶段。"],
    actionItems: [
      { action: "输出三个核心页面高保真稿", owner: "李娜", dueDate: "2026-05-20", status: "进行中", acceptanceCriteria: "首页、会前、会后页面可完整走 demo", sourceText: "设计这边周三前给出首页、会前、会后三个核心页面的高保真稿" },
      { action: "完成静态演示版本", owner: "陈强", dueDate: "2026-05-22", status: "未开始", acceptanceCriteria: "使用 mock AI 返回纪要和待办卡片", sourceText: "前端周五前完成静态演示版本" },
    ],
  },
  {
    id: 2,
    title: "增长活动复盘会",
    projectName: "Q2 增长实验",
    time: "2026-05-12 16:00",
    tags: ["复盘", "增长", "决策"],
    summary: "复盘上周活动转化数据，决定保留低门槛试用入口并重写邮件召回文案。",
    decisions: ["保留低门槛试用入口。", "召回邮件从功能介绍改为场景问题切入。"],
    actionItems: [
      { action: "重写三版召回邮件", owner: "周敏", dueDate: "2026-05-17", status: "已完成", acceptanceCriteria: "产出 A/B/C 三版文案", sourceText: "周敏负责写三版召回邮件" },
    ],
  },
  {
    id: 3,
    title: "算法接口预研",
    projectName: "AI 能力接入",
    time: "2026-05-09 14:30",
    tags: ["算法", "接口", "预研"],
    summary: "讨论纪要提取、责任人识别、时间规范化三个接口能力，确认先输出 JSON schema。",
    decisions: ["先统一 extractMeetingResult 的 JSON schema。"],
    actionItems: [
      { action: "整理提取接口字段规范", owner: "算法组", dueDate: "2026-05-19", status: "进行中", acceptanceCriteria: "覆盖 summary、decisions、actionItems", sourceText: "先把接口字段规范整理出来" },
    ],
  },
];

let activeTag = "全部";
let currentActions = [];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function switchView(view) {
  $$(".view").forEach((node) => node.classList.remove("active"));
  $(`#${view}-view`).classList.add("active");
  $$(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
}

function renderStats() {
  $("#stat-meetings").textContent = meetings.length;
  $("#stat-actions").textContent = meetings.reduce((sum, meeting) => sum + meeting.actionItems.length, 0);
}

function renderRecentMeetings() {
  $("#recent-meetings").innerHTML = meetings.slice(0, 3).map((meeting) => `
    <article class="meeting-row">
      <div>
        <strong>${meeting.title}</strong>
        <p>${meeting.projectName} · ${meeting.time}</p>
        <div class="pill-row">${meeting.tags.map((tag) => `<span class="pill">${tag}</span>`).join("")}</div>
      </div>
      <button class="ghost-button" data-view="archive" type="button">详情</button>
    </article>
  `).join("");
}

function renderFiles() {
  $("#file-list").innerHTML = demoFiles.map((file) => `
    <div class="file-item">
      <strong>${file.name}</strong>
      <span>${file.type} · ${file.time}</span>
    </div>
  `).join("");
}

function generateAgenda(event) {
  event.preventDefault();
  const title = $("#meeting-title").value.trim() || "未命名会议";
  const projectName = $("#project-name").value.trim() || "默认项目";
  const participants = $("#participants").value.trim();
  const background = $("#background-input").value.trim();

  $("#agenda-preview").innerHTML = `
    <div class="agenda-block">
      <h3>${title}</h3>
      <p>${projectName} · ${participants}</p>
    </div>
    <div class="agenda-block">
      <h3>背景摘要</h3>
      <p>${background.slice(0, 118)}${background.length > 118 ? "..." : ""}</p>
    </div>
    <div class="agenda-block">
      <h3>建议议程</h3>
      <ul>
        <li>确认本次会议目标和预期决策。</li>
        <li>对齐会前资料与当前分歧。</li>
        <li>锁定 MVP 功能范围和非目标。</li>
        <li>明确下一步行动、负责人和截止时间。</li>
      </ul>
    </div>
  `;
  showToast("已生成结构化议程和资料包预览。");
}

function extractMeetingResult() {
  const transcript = $("#transcript-input").value.trim();
  const result = {
    summary: "本次会议确定 MeetPilot MVP 先跑通会前准备、会后待办提取和历史沉淀闭环，暂不接入真实日历同步，算法能力先预留接口。",
    decisions: [
      { content: "MVP 阶段不做真实日历同步，优先完成可演示闭环。", sourceText: "不做真实日历同步，先把会前资料聚合和会后待办提取跑通" },
      { content: "算法接口先预留，真实模型接入放到下一阶段。", sourceText: "算法接口先预留，真实模型接入放到下一阶段" },
    ],
    actionItems: [
      { action: "给出三个核心页面高保真稿", owner: "李娜", dueDate: "2026-05-20", status: "进行中", acceptanceCriteria: "首页、会前、会后三个核心页面能完整走完 demo", sourceText: "设计这边周三前给出首页、会前、会后三个核心页面的高保真稿" },
      { action: "完成静态演示版本", owner: "陈强", dueDate: "2026-05-22", status: "未开始", acceptanceCriteria: "使用 mock AI 返回纪要和待办卡片", sourceText: "前端周五前完成静态演示版本" },
      { action: "组织内部评审", owner: "王经理", dueDate: "2026-05-25", status: "未开始", acceptanceCriteria: "完成一次内部评审并记录修改项", sourceText: "下周一我们做一次内部评审" },
    ],
  };

  if (transcript.includes("算法")) {
    result.decisions.push({ content: "提取接口需要保持可替换，方便后续接入真实模型。", sourceText: "算法接口先预留" });
  }

  $("#summary-output").value = result.summary;
  renderDecisions(result.decisions);
  currentActions = result.actionItems;
  renderActionCards();
  showToast("已提取会议摘要、核心决策和待办卡片。");
}

function renderDecisions(decisions) {
  $("#decision-list").innerHTML = decisions.map((decision, index) => `
    <label class="decision-item">
      决策 ${index + 1}
      <input value="${decision.content}" data-decision-index="${index}" />
      <span>来源：${decision.sourceText}</span>
    </label>
  `).join("");
}

function renderActionCards() {
  $("#action-cards").innerHTML = currentActions.map((item, index) => `
    <article class="action-card">
      <header>
        <h3 contenteditable="true" data-action-field="action" data-index="${index}">${item.action}</h3>
        <select class="status-select" data-action-field="status" data-index="${index}">
          ${["未开始", "进行中", "已完成"].map((status) => `<option ${item.status === status ? "selected" : ""}>${status}</option>`).join("")}
        </select>
      </header>
      <div class="card-fields">
        <label>负责人<input value="${item.owner}" data-action-field="owner" data-index="${index}" /></label>
        <label>DDL<input value="${item.dueDate}" data-action-field="dueDate" data-index="${index}" /></label>
        <label>验收标准<input value="${item.acceptanceCriteria}" data-action-field="acceptanceCriteria" data-index="${index}" /></label>
      </div>
      <p class="source-text">来源片段：${item.sourceText}</p>
    </article>
  `).join("");
}

function syncActionEdit(event) {
  const field = event.target.dataset.actionField;
  const index = Number(event.target.dataset.index);
  if (!field || Number.isNaN(index)) return;
  currentActions[index][field] = event.target.value || event.target.textContent;
}

function saveMeeting() {
  const title = $("#meeting-title").value.trim() || "刚结束的会议";
  const decisions = $$("[data-decision-index]").map((input) => input.value);
  meetings.unshift({
    id: Date.now(),
    title,
    projectName: $("#project-name").value.trim() || "MeetPilot 产品化",
    time: new Date().toLocaleString("zh-CN", { hour12: false }),
    tags: ["会后", "待办", "决策"],
    summary: $("#summary-output").value,
    decisions,
    actionItems: currentActions.length ? currentActions : [],
  });
  renderAll();
  showToast("会议已保存到全局沉淀池。");
}

function renderArchive() {
  const allTags = ["全部", ...new Set(meetings.flatMap((meeting) => meeting.tags))];
  $("#tag-row").innerHTML = allTags.map((tag) => `
    <button class="tag-filter ${tag === activeTag ? "active" : ""}" data-tag="${tag}" type="button">${tag}</button>
  `).join("");

  const query = $("#archive-search").value.trim().toLowerCase();
  const filtered = meetings.filter((meeting) => {
    const tagMatch = activeTag === "全部" || meeting.tags.includes(activeTag);
    const searchBlob = [meeting.title, meeting.projectName, meeting.summary, ...meeting.tags, ...meeting.decisions, ...meeting.actionItems.map((item) => `${item.action} ${item.owner}`)].join(" ").toLowerCase();
    return tagMatch && (!query || searchBlob.includes(query));
  });

  $("#archive-list").innerHTML = filtered.map((meeting) => `
    <article class="archive-row">
      <div>
        <strong>${meeting.title}</strong>
        <p>${meeting.summary}</p>
        <p>${meeting.actionItems.map((item) => `${item.owner}：${item.action}`).join(" · ")}</p>
        <div class="pill-row">${meeting.tags.map((tag) => `<span class="pill">${tag}</span>`).join("")}</div>
      </div>
      <div class="pill-row">
        <span class="pill">${meeting.decisions.length} 个决策</span>
        <span class="pill">${meeting.actionItems.length} 个待办</span>
      </div>
    </article>
  `).join("") || `<p>没有匹配的历史会议。</p>`;
}

function copyFollowup() {
  const text = currentActions.map((item) => `- ${item.action}｜${item.owner}｜${item.dueDate}｜${item.acceptanceCriteria}`).join("\n");
  navigator.clipboard?.writeText(text);
  showToast("跟进文本已复制。");
}

function addSelectedText() {
  const textarea = $("#transcript-input");
  const selection = textarea.value.slice(textarea.selectionStart, textarea.selectionEnd).trim();
  if (!selection) {
    showToast("先在左侧会议记录中选中一段文本。");
    return;
  }
  $("#summary-output").value = `${$("#summary-output").value}\n补充：${selection}`.trim();
  showToast("选中文本已补充到右侧纪要。");
}

function renderAll() {
  renderStats();
  renderRecentMeetings();
  renderFiles();
  renderArchive();
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) switchView(viewButton.dataset.view);

  const tagButton = event.target.closest("[data-tag]");
  if (tagButton) {
    activeTag = tagButton.dataset.tag;
    renderArchive();
  }
});

$("#prep-form").addEventListener("submit", generateAgenda);
$("#drop-zone").addEventListener("click", () => {
  demoFiles.push({ name: `补充资料-${demoFiles.length + 1}.docx`, type: "DOCX", time: "刚刚" });
  renderFiles();
  showToast("已添加一份模拟资料。");
});
$("#share-link").addEventListener("click", () => showToast("资料包链接已复制：meetpilot.local/pack/mvp-review"));
$("#extract-btn").addEventListener("click", extractMeetingResult);
$("#action-cards").addEventListener("input", syncActionEdit);
$("#action-cards").addEventListener("change", syncActionEdit);
$("#save-meeting").addEventListener("click", saveMeeting);
$("#copy-followup").addEventListener("click", copyFollowup);
$("#mock-send").addEventListener("click", () => showToast("已模拟分发到团队协作群和负责人邮箱。"));
$("#archive-search").addEventListener("input", renderArchive);
$("#use-selection").addEventListener("click", addSelectedText);

generateAgenda(new Event("submit"));
extractMeetingResult();
renderAll();
