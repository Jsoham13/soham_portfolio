/**
 * Gemini Portfolio Chatbot ("Ask Soham's AI")
 * - Safe DOM-based markdown rendering (zero innerHTML with model output)
 * - sessionStorage persistence, capped at last 10 turns sent to POST /api/chat
 * - 4 suggested chips, client cooldown, focus trap, Esc to close, friendly errors
 */

const STORAGE_KEY = "soham_portfolio_chat_v1";
const MAX_HISTORY_TURNS = 10;
const MAX_CHAR_LENGTH = 500;
const COOLDOWN_MS = 2500;

/**
 * Safely parse inline markdown (**bold**, `code`, [label](url)) into DOM nodes.
 */
function appendInlineMarkdown(parent, text) {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }

    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      const strong = document.createElement("strong");
      strong.textContent = token.slice(2, -2);
      parent.appendChild(strong);
    } else if (token.startsWith("`") && token.endsWith("`")) {
      const code = document.createElement("code");
      code.textContent = token.slice(1, -1);
      parent.appendChild(code);
    } else if (token.startsWith("[")) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const [, label, rawUrl] = linkMatch;
        const safeUrl = getSafeHref(rawUrl);
        if (safeUrl) {
          const anchor = document.createElement("a");
          anchor.href = safeUrl;
          anchor.textContent = label;
          if (!safeUrl.startsWith("mailto:")) {
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";
          }
          parent.appendChild(anchor);
        } else {
          parent.appendChild(document.createTextNode(label));
        }
      }
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parent.appendChild(document.createTextNode(text.slice(lastIndex)));
  }
}

function getSafeHref(rawUrl) {
  const trimmed = String(rawUrl || "").trim();
  if (/^(https?:\/\/|mailto:)/i.test(trimmed)) {
    return trimmed;
  }
  return null;
}

/**
 * Render basic markdown (paragraphs, unordered/ordered lists, inline formatting) safely.
 */
function renderMarkdownSafe(text) {
  const fragment = document.createDocumentFragment();
  const lines = String(text || "").replace(/\r\n/g, "\n").split("\n");

  let listEl = null;
  let listType = null;
  let paragraphLines = [];

  function flushParagraph() {
    if (paragraphLines.length === 0) return;
    const p = document.createElement("p");
    appendInlineMarkdown(p, paragraphLines.join(" "));
    fragment.appendChild(p);
    paragraphLines = [];
  }

  function flushList() {
    if (!listEl) return;
    fragment.appendChild(listEl);
    listEl = null;
    listType = null;
  }

  lines.forEach((rawLine) => {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      return;
    }

    const ulMatch = /^[-*]\s+(.*)$/.exec(line);
    const olMatch = /^\d+\.\s+(.*)$/.exec(line);

    if (ulMatch) {
      flushParagraph();
      if (listType !== "ul") {
        flushList();
        listEl = document.createElement("ul");
        listType = "ul";
      }
      const li = document.createElement("li");
      appendInlineMarkdown(li, ulMatch[1]);
      listEl.appendChild(li);
    } else if (olMatch) {
      flushParagraph();
      if (listType !== "ol") {
        flushList();
        listEl = document.createElement("ol");
        listType = "ol";
      }
      const li = document.createElement("li");
      appendInlineMarkdown(li, olMatch[1]);
      listEl.appendChild(li);
    } else {
      flushList();
      paragraphLines.push(line);
    }
  });

  flushParagraph();
  flushList();

  return fragment;
}

function loadHistory() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        (item.role === "user" || item.role === "assistant") &&
        typeof item.content === "string" &&
        item.content.trim().length > 0
    );
  } catch {
    return [];
  }
}

function saveHistory(history) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(-20)));
  } catch {
    // Ignore sessionStorage errors
  }
}

export function initChatbot(config) {
  const fab = document.getElementById("chatbotFab");
  const panel = document.getElementById("chatbotPanel");
  const titleEl = document.getElementById("chatbotTitle");
  const subtitleEl = document.getElementById("chatbotSubtitle");
  const messagesEl = document.getElementById("chatbotMessages");
  const suggestionsEl = document.getElementById("chatbotSuggestions");
  const formEl = document.getElementById("chatbotForm");
  const inputEl = document.getElementById("chatbotInput");
  const charCountEl = document.getElementById("chatbotCharCount");
  const sendBtn = document.getElementById("chatbotSendBtn");
  const clearBtn = document.getElementById("chatbotClearBtn");
  const closeBtn = document.getElementById("chatbotCloseBtn");

  if (!fab || !panel || !messagesEl || !formEl || !inputEl || !sendBtn) return;

  if (titleEl && config.title) titleEl.textContent = config.title;
  if (subtitleEl && config.subtitle) subtitleEl.textContent = config.subtitle;

  let history = loadHistory();
  let isLoading = false;
  let cooldownUntil = 0;
  let cooldownTimer = null;

  function updateSendAvailability() {
    const text = inputEl.value.trim();
    const inCooldown = Date.now() < cooldownUntil;
    sendBtn.disabled = isLoading || inCooldown || text.length === 0 || text.length > MAX_CHAR_LENGTH;
    if (charCountEl) {
      charCountEl.textContent = `${inputEl.value.length} / ${MAX_CHAR_LENGTH}`;
    }
  }

  function scrollToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function createBubble(role, text, isError = false) {
    const bubble = document.createElement("div");
    bubble.className = isError
      ? "chat-bubble chat-bubble--error"
      : `chat-bubble chat-bubble--${role}`;

    if (role === "user") {
      bubble.textContent = text;
    } else {
      bubble.appendChild(renderMarkdownSafe(text));
    }
    return bubble;
  }

  function renderConversation() {
    messagesEl.textContent = "";

    const welcomeBubble = createBubble("assistant", config.welcomeMessage);
    messagesEl.appendChild(welcomeBubble);

    history.forEach((msg) => {
      messagesEl.appendChild(createBubble(msg.role, msg.content));
    });

    renderSuggestions();
    scrollToBottom();
  }

  function renderSuggestions() {
    if (!suggestionsEl) return;
    const hasConversation = history.length > 0;
    suggestionsEl.hidden = hasConversation;
    suggestionsEl.textContent = "";

    if (hasConversation) return;

    (config.suggestedQuestions || []).slice(0, 4).forEach((question) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "chatbot-chip";
      chip.textContent = question;
      chip.addEventListener("click", () => {
        sendMessage(question);
      });
      suggestionsEl.appendChild(chip);
    });
  }

  function showTypingIndicator() {
    const indicator = document.createElement("div");
    indicator.className = "chat-typing";
    indicator.id = "chatbotTypingIndicator";
    indicator.setAttribute("aria-label", "Assistant is typing");
    for (let i = 0; i < 3; i += 1) {
      const dot = document.createElement("span");
      dot.className = "chat-typing__dot";
      indicator.appendChild(dot);
    }
    messagesEl.appendChild(indicator);
    scrollToBottom();
    return indicator;
  }

  function mapErrorMessage(status, code, serverError) {
    if (status === 429 || code === "RATE_LIMITED" || code === "UPSTREAM_RATE_LIMIT") {
      return "Too many messages right now. Please wait a few seconds and try again.";
    }
    if (status === 503 || code === "MISSING_API_KEY") {
      return "The AI assistant is not configured on the server yet (missing GEMINI_API_KEY). You can still explore Soham's portfolio or email him directly at sohamj346@gmail.com.";
    }
    if (status === 404) {
      return "The /api/chat endpoint is unavailable in static preview mode. Run `vercel dev` locally or deploy to Vercel to chat with Gemini.";
    }
    if (serverError) {
      return serverError;
    }
    return "Network error while reaching the AI assistant. Please check your connection and try again.";
  }

  async function sendMessage(rawText) {
    const content = String(rawText || "").trim();
    if (!content || isLoading) return;
    if (Date.now() < cooldownUntil) return;
    if (content.length > MAX_CHAR_LENGTH) return;

    const userMsg = { role: "user", content };
    history.push(userMsg);
    saveHistory(history);

    inputEl.value = "";
    inputEl.style.height = "auto";
    isLoading = true;
    cooldownUntil = Date.now() + COOLDOWN_MS;
    updateSendAvailability();

    renderSuggestions();
    messagesEl.appendChild(createBubble("user", content));
    const typingEl = showTypingIndicator();

    try {
      const payload = {
        messages: history.slice(-MAX_HISTORY_TURNS),
      };

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }

      typingEl.remove();

      if (!response.ok || !data || typeof data.reply !== "string") {
        const friendly = mapErrorMessage(response.status, data?.code, data?.error);
        messagesEl.appendChild(createBubble("assistant", friendly, true));
        scrollToBottom();
        return;
      }

      const assistantMsg = { role: "assistant", content: data.reply.trim() };
      history.push(assistantMsg);
      saveHistory(history);
      messagesEl.appendChild(createBubble("assistant", assistantMsg.content));
      scrollToBottom();
    } catch {
      typingEl.remove();
      messagesEl.appendChild(createBubble("assistant", mapErrorMessage(0), true));
      scrollToBottom();
    } finally {
      isLoading = false;
      updateSendAvailability();
      if (cooldownTimer) window.clearTimeout(cooldownTimer);
      cooldownTimer = window.setTimeout(updateSendAvailability, COOLDOWN_MS + 50);
    }
  }

  function getFocusableElements() {
    return Array.from(
      panel.querySelectorAll(
        'button:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hidden && el.offsetParent !== null);
  }

  function openPanel() {
    panel.hidden = false;
    fab.setAttribute("aria-expanded", "true");
    scrollToBottom();
    window.setTimeout(() => {
      inputEl.focus();
    }, 30);
  }

  function closePanel() {
    panel.hidden = true;
    fab.setAttribute("aria-expanded", "false");
    fab.focus();
  }

  fab.addEventListener("click", () => {
    if (panel.hidden) {
      openPanel();
    } else {
      closePanel();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closePanel);
  }

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      history = [];
      saveHistory(history);
      renderConversation();
      inputEl.focus();
    });
  }

  inputEl.addEventListener("input", () => {
    inputEl.style.height = "auto";
    inputEl.style.height = `${Math.min(inputEl.scrollHeight, 96)}px`;
    updateSendAvailability();
  });

  inputEl.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (!sendBtn.disabled) {
        sendMessage(inputEl.value);
      }
    }
  });

  formEl.addEventListener("submit", (event) => {
    event.preventDefault();
    sendMessage(inputEl.value);
  });

  document.addEventListener("keydown", (event) => {
    if (panel.hidden) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closePanel();
      return;
    }

    if (event.key === "Tab") {
      const focusable = getFocusableElements();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  renderConversation();
  updateSendAvailability();
}
