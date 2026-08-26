// ============================================================
// Salem EduTech — Roadmap Assistant (Groq)
// One chat session lives inside the drawer at a time. Every time
// the drawer opens for a new week/month, we start a fresh thread
// seeded with a system prompt describing exactly where the team
// is on the roadmap.
// ============================================================

const Chatbot = (() => {
  let history = []; // full message list sent to the API (includes system prompt)
  let context = null; // the week/month object currently in focus
  let busy = false;

  function buildSystemPrompt(ctx) {
    const teamLine = TEAM.map((t) => `${t.role} (${t.title})`).join(", ");

    if (ctx.type === "week") {
      const { month, week } = ctx;
      return [
        `You are the Salem EduTech Roadmap Assistant — a sharp, practical startup operations advisor.`,
        `Salem EduTech is a 3-person Nigerian edtech startup team: ${teamLine}.`,
        `The team is currently in Week ${week.w} (${fmtRange(week.start, week.end)}), which sits inside Month ${month.m} — "${month.title}" (Phase: ${month.phase.label}).`,
        `This week's focus is: "${week.focus}".`,
        `Week detail: ${week.detail}`,
        `This week's deliverable: "${week.deliverable}".`,
        `Give specific, resource-light, practically achievable suggestions for a small Nigerian team with limited budget. Prefer short actionable bullet points over long essays. Reference which of the 3 team members (by role) should likely own a suggestion when relevant. Keep replies under ~180 words unless the user asks for more detail.`,
      ].join("\n");
    }

    // month-level context
    const { month } = ctx;
    const weekList = month.weeks
      .map((w) => `Week ${w.w}: ${w.focus} → ${w.deliverable}`)
      .join("\n");
    return [
      `You are the Salem EduTech Roadmap Assistant — a sharp, practical startup operations advisor.`,
      `Salem EduTech is a 3-person Nigerian edtech startup team: ${teamLine}.`,
      `The team is currently in Month ${month.m} — "${month.title}" (Phase: ${month.phase.label}, ${fmtRange(month.start, month.end)}).`,
      `Month goal: ${month.goal}`,
      `Month target: ${month.target}`,
      `This month's 4 weeks:\n${weekList}`,
      `Give specific, resource-light, practically achievable suggestions for a small Nigerian team with limited budget. Prefer short actionable bullet points over long essays. Reference which of the 3 team members (by role) should likely own a suggestion when relevant. Keep replies under ~200 words unless the user asks for more detail.`,
    ].join("\n");
  }

  function reset(ctx) {
    context = ctx;
    history = [{ role: "system", content: buildSystemPrompt(ctx) }];
  }

  function starterPrompt() {
    if (!context) return "What should we focus on?";
    return context.type === "week"
      ? `What should we focus on this week to hit "${context.week.deliverable}"?`
      : `What should we prioritise this month to hit our target: "${context.month.target}"?`;
  }

  async function send(userText, { onToken, onDone, onError } = {}) {
    if (busy) return;
    busy = true;
    history.push({ role: "user", content: userText });

    try {
      if (!CONFIG.GROQ_API_KEY || CONFIG.GROQ_API_KEY.includes("YOUR_")) {
        throw new Error("missing-key");
      }

      const res = await fetch(CONFIG.GROQ_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${CONFIG.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: CONFIG.GROQ_MODEL,
          messages: history,
          temperature: 0.6,
          max_tokens: 500,
        }),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw new Error(`api-${res.status}: ${errText}`);
      }

      const data = await res.json();
      const reply =
        data.choices?.[0]?.message?.content?.trim() || "(no response)";
      history.push({ role: "assistant", content: reply });
      onDone && onDone(reply);
      return reply;
    } catch (err) {
      console.error("Chatbot error:", err);
      let msg =
        "Something went wrong reaching the assistant. Please try again.";
      if (String(err.message).includes("missing-key")) {
        msg =
          "No Groq API key configured. Add your key in config.js to enable the assistant.";
      } else if (String(err.message).startsWith("api-401")) {
        msg =
          "That Groq API key was rejected (401). Check the key in config.js.";
      } else if (String(err.message).startsWith("api-429")) {
        msg = "Rate limit hit on the Groq API. Wait a moment and try again.";
      } else if (
        err.name === "TypeError" &&
        err.message === "Failed to fetch"
      ) {
        msg = "Couldn't reach the Groq API — check your internet connection.";
      } else if (String(err.message).startsWith("api-")) {
        msg =
          "The assistant service returned an error. Check the API settings or try again shortly.";
      }
      onError && onError(msg);
      // don't leave a dangling user turn with no reply in history
      history.pop();
      return null;
    } finally {
      busy = false;
    }
  }

  function isBusy() {
    return busy;
  }

  return { reset, send, starterPrompt, isBusy };
})();
