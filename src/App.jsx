import { useState } from "react";

const QUADRANTS = {
  do_first: { label: "DO FIRST", sub: "Urgent + Important", color: "#C0392B", lightColor: "#C0392B", darkColor: "#F7C1C1", lightBg: "#FDECEA", darkBg: "#501313", icon: "⚡", order: 1 },
  schedule:  { label: "SCHEDULE", sub: "Not Urgent + Important", color: "#1A5EA8", lightColor: "#1A5EA8", darkColor: "#B5D4F4", lightBg: "#EAF2FB", darkBg: "#042C53", icon: "📅", order: 2 },
  delegate:  { label: "DELEGATE", sub: "Urgent + Not Important", color: "#B7770D", lightColor: "#B7770D", darkColor: "#FAC775", lightBg: "#FEF6E4", darkBg: "#412402", icon: "→", order: 3 },
  eliminate: { label: "ELIMINATE", sub: "Not Urgent + Not Important", color: "#5F5E5A", lightColor: "#5F5E5A", darkColor: "#D3D1C7", lightBg: "#F1EFE8", darkBg: "#2C2C2A", icon: "✕", order: 4 },
};

const dark = {
  app: "#0e0f11", surface: "#1a1b1e", border: "#2e2e30", borderHover: "#3e3e40",
  text: "#e8e6e0", textMuted: "#888780", textFaint: "#5a5855", textDim: "#3e3e40",
  accent: "#EF9F27", accentHover: "#FAC775", inputBg: "#1a1b1e", addMoreBg: "#0e0f11",
  pillBg: "#1a1b1e", rankColor: "#2e2e30", errorBg: "#501313", errorBorder: "#A32D2D",
  errorText: "#F7C1C1", calBg: "#0e2a1a", calBorder: "#1a5e35", calText: "#7DCEA0",
  calBtnBg: "#1a3a28", calSuccessBg: "#0e2a1a", calSuccessText: "#7DCEA0",
  roleBg: "#141518", roleTagBg: "#22232a",
};
const light = {
  app: "#F7F6F2", surface: "#FFFFFF", border: "#E0DED8", borderHover: "#C8C6C0",
  text: "#1a1a18", textMuted: "#6B6965", textFaint: "#9E9B96", textDim: "#C8C6C0",
  accent: "#D4820A", accentHover: "#BA7517", inputBg: "#FFFFFF", addMoreBg: "#F0EDE8",
  pillBg: "#EDEAE4", rankColor: "#D8D6D0", errorBg: "#FDECEA", errorBorder: "#E8A09A",
  errorText: "#8B2020", calBg: "#EDFAF3", calBorder: "#A8DFC0", calText: "#1D7A45",
  calBtnBg: "#D4F4E4", calSuccessBg: "#EDFAF3", calSuccessText: "#1D7A45",
  roleBg: "#F0EDE8", roleTagBg: "#E8E5DF",
};

const buildStyles = (t) => `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Sora:wght@300;400;600;700&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Sora', sans-serif; background: ${t.app}; }
  .em-app { min-height: 100vh; background: ${t.app}; color: ${t.text}; padding: 2rem 1.5rem 4rem; font-family: 'Sora', sans-serif; transition: background 0.25s, color 0.25s; }

  .em-header { text-align: center; margin-bottom: 2.5rem; position: relative; }
  .em-eyebrow { font-family: 'Space Mono', monospace; font-size: 11px; letter-spacing: 0.25em; color: ${t.textMuted}; text-transform: uppercase; margin-bottom: 0.5rem; }
  .em-title { font-size: 3rem; font-weight: 700; color: ${t.text}; letter-spacing: -0.04em; line-height: 1; }
  .em-title span { color: ${t.accent}; }
  .em-subtitle { margin-top: 0.5rem; font-size: 0.9rem; color: ${t.textMuted}; font-weight: 300; }
  .em-theme-toggle { position: absolute; right: 0; top: 4px; background: ${t.surface}; border: 1px solid ${t.border}; border-radius: 999px; padding: 6px 14px; font-size: 0.75rem; font-family: 'Space Mono', monospace; color: ${t.textMuted}; cursor: pointer; letter-spacing: 0.05em; transition: all 0.2s; display: flex; align-items: center; gap: 6px; }
  .em-theme-toggle:hover { border-color: ${t.accent}; color: ${t.accent}; }

  /* Role section */
  .em-role-section { max-width: 680px; margin: 0 auto 1.5rem; background: ${t.roleBg}; border: 1px solid ${t.border}; border-radius: 12px; padding: 1rem 1.1rem; }
  .em-role-label { font-family: 'Space Mono', monospace; font-size: 10px; letter-spacing: 0.15em; color: ${t.textFaint}; text-transform: uppercase; margin-bottom: 0.6rem; }
  .em-role-row { display: flex; gap: 10px; margin-bottom: 0.75rem; }
  .em-role-input { flex: 1; background: ${t.inputBg}; border: 1px solid ${t.border}; border-radius: 8px; padding: 0.6rem 0.9rem; font-size: 0.88rem; font-family: 'Sora', sans-serif; color: ${t.text}; outline: none; transition: border-color 0.2s; }
  .em-role-input::placeholder { color: ${t.textFaint}; }
  .em-role-input:focus { border-color: ${t.accent}; }
  .em-delegate-toggle { display: flex; align-items: center; gap: 10px; }
  .em-toggle-track { width: 36px; height: 20px; border-radius: 999px; background: ${t.border}; position: relative; cursor: pointer; transition: background 0.2s; flex-shrink: 0; border: none; padding: 0; }
  .em-toggle-track.on { background: ${t.accent}; }
  .em-toggle-thumb { width: 14px; height: 14px; border-radius: 50%; background: white; position: absolute; top: 3px; left: 3px; transition: left 0.2s; }
  .em-toggle-track.on .em-toggle-thumb { left: 19px; }
  .em-toggle-label { font-size: 0.82rem; color: ${t.textMuted}; }
  .em-toggle-label span { color: ${t.text}; font-weight: 600; }

  .em-input-section { max-width: 680px; margin: 0 auto 2rem; }
  .em-input-row { display: flex; gap: 10px; margin-bottom: 10px; }
  .em-input { flex: 1; background: ${t.inputBg}; border: 1px solid ${t.border}; border-radius: 10px; padding: 0.75rem 1rem; font-size: 0.95rem; font-family: 'Sora', sans-serif; color: ${t.text}; outline: none; transition: border-color 0.2s; }
  .em-input::placeholder { color: ${t.textFaint}; }
  .em-input:focus { border-color: ${t.accent}; }
  .em-add-btn { background: ${t.accent}; color: ${t.app}; border: none; border-radius: 10px; padding: 0.75rem 1.25rem; font-weight: 700; font-size: 1.1rem; cursor: pointer; transition: all 0.15s; font-family: 'Sora', sans-serif; line-height: 1; }
  .em-add-btn:hover { background: ${t.accentHover}; transform: scale(1.03); }
  .em-add-btn:active { transform: scale(0.97); }

  .em-task-pills { display: flex; flex-wrap: wrap; gap: 8px; min-height: 36px; margin-bottom: 1rem; }
  .em-pill { background: ${t.pillBg}; border: 1px solid ${t.border}; border-radius: 999px; padding: 5px 12px 5px 14px; font-size: 0.82rem; color: ${t.text}; display: flex; align-items: center; gap: 8px; }
  .em-pill-remove { background: none; border: none; color: ${t.textFaint}; cursor: pointer; font-size: 14px; line-height: 1; padding: 0; transition: color 0.15s; }
  .em-pill-remove:hover { color: #C0392B; }

  .em-analyze-btn { width: 100%; background: transparent; border: 1.5px solid ${t.accent}; color: ${t.accent}; border-radius: 10px; padding: 0.9rem; font-size: 1rem; font-weight: 600; font-family: 'Sora', sans-serif; cursor: pointer; transition: all 0.2s; letter-spacing: 0.02em; }
  .em-analyze-btn:hover:not(:disabled) { background: ${t.accent}; color: ${t.app}; }
  .em-analyze-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  .em-loading { text-align: center; padding: 3rem 0; color: ${t.textMuted}; font-family: 'Space Mono', monospace; font-size: 0.85rem; letter-spacing: 0.05em; }
  .em-loading-dot { display: inline-block; animation: blink 1.2s infinite; }
  .em-loading-dot:nth-child(2) { animation-delay: 0.2s; }
  .em-loading-dot:nth-child(3) { animation-delay: 0.4s; }
  @keyframes blink { 0%,80%,100%{opacity:0.2;}40%{opacity:1;} }

  /* Context bar shown after analysis */
  .em-context-bar { max-width: 900px; margin: 0 auto 1.2rem; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
  .em-context-tag { background: ${t.roleTagBg}; border: 1px solid ${t.border}; border-radius: 999px; padding: 4px 12px; font-size: 0.78rem; color: ${t.textMuted}; font-family: 'Space Mono', monospace; letter-spacing: 0.04em; }
  .em-context-tag span { color: ${t.accent}; }

  .em-stats { display: flex; gap: 20px; justify-content: center; margin-bottom: 1.5rem; flex-wrap: wrap; }
  .em-stat { font-family: 'Space Mono', monospace; font-size: 11px; color: ${t.textFaint}; display: flex; align-items: center; gap: 6px; letter-spacing: 0.05em; }
  .em-stat-num { color: ${t.accent}; font-size: 14px; font-weight: 700; }

  .em-matrix { max-width: 900px; margin: 0 auto 1.5rem; }
  .em-matrix-labels { display: grid; margin-bottom: 0; text-align: center; }
  .em-matrix-labels.with-delegate { grid-template-columns: 80px 1fr 1fr; }
  .em-matrix-labels.no-delegate { grid-template-columns: 80px 1fr 1fr; }
  .em-axis-label { font-family: 'Space Mono', monospace; font-size: 10px; letter-spacing: 0.15em; color: ${t.textFaint}; text-transform: uppercase; padding: 0.5rem 0; }
  .em-matrix-body { display: grid; grid-template-rows: auto auto; gap: 10px; }
  .em-matrix-body.with-delegate { grid-template-columns: 80px 1fr 1fr; }
  .em-matrix-body.no-delegate { grid-template-columns: 80px 1fr 1fr; }
  .em-side-label { display: flex; align-items: center; justify-content: flex-end; padding-right: 10px; }
  .em-side-label-text { font-family: 'Space Mono', monospace; font-size: 10px; letter-spacing: 0.15em; color: ${t.textFaint}; text-transform: uppercase; writing-mode: vertical-rl; transform: rotate(180deg); }
  .em-quadrant { background: ${t.surface}; border: 1px solid ${t.border}; border-radius: 14px; padding: 1rem; min-height: 130px; transition: border-color 0.2s, background 0.25s; }
  .em-quadrant:hover { border-color: ${t.borderHover}; }
  .em-q-header { display: flex; align-items: center; gap: 8px; margin-bottom: 0.65rem; padding-bottom: 0.55rem; border-bottom: 1px solid ${t.border}; }
  .em-q-icon { font-size: 12px; width: 24px; height: 24px; border-radius: 6px; display: flex; align-items: center; justify-content: center; }
  .em-q-title { font-family: 'Space Mono', monospace; font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; }
  .em-q-sub { font-size: 0.68rem; color: ${t.textFaint}; font-weight: 300; }
  .em-task-item { display: flex; align-items: flex-start; gap: 6px; margin-bottom: 5px; font-size: 0.81rem; color: ${t.text}; line-height: 1.4; padding: 3px 4px 3px 2px; border-radius: 5px; transition: background 0.15s; }
  .em-task-item:hover { background: ${t.pillBg}; }
  .em-task-item:hover .em-task-x { opacity: 1; }
  .em-task-num { font-family: 'Space Mono', monospace; font-size: 10px; color: ${t.textFaint}; padding-top: 1px; min-width: 14px; flex-shrink: 0; }
  .em-task-body { flex: 1; min-width: 0; }
  .em-task-name { word-break: break-word; }
  .em-task-reason { font-size: 0.7rem; color: ${t.textFaint}; margin-top: 2px; font-style: italic; }
  .em-task-x { background: none; border: none; color: ${t.textFaint}; cursor: pointer; opacity: 0; font-size: 12px; transition: all 0.15s; padding: 0 2px; line-height: 1; flex-shrink: 0; margin-top: 1px; }
  .em-task-x:hover { color: #C0392B; }
  .em-task-done-style { text-decoration: line-through; color: ${t.textDim}; }
  .em-empty { text-align: center; color: ${t.textDim}; font-size: 0.78rem; padding: 1.25rem 0; font-style: italic; }

  /* No-delegate full-width row */
  .em-quadrant-fullrow { grid-column: 2 / 4; }

  .em-add-more-bar { max-width: 900px; margin: 0 auto 2rem; background: ${t.surface}; border: 1px dashed ${t.border}; border-radius: 12px; padding: 0.85rem 1rem; }
  .em-add-more-label { font-family: 'Space Mono', monospace; font-size: 10px; letter-spacing: 0.15em; color: ${t.textFaint}; text-transform: uppercase; margin-bottom: 0.6rem; }
  .em-add-more-row { display: flex; gap: 8px; flex-wrap: wrap; }
  .em-add-more-input { flex: 1; min-width: 180px; background: ${t.addMoreBg}; border: 1px solid ${t.border}; border-radius: 8px; padding: 0.6rem 0.9rem; font-size: 0.88rem; font-family: 'Sora', sans-serif; color: ${t.text}; outline: none; transition: border-color 0.2s; }
  .em-add-more-input::placeholder { color: ${t.textFaint}; }
  .em-add-more-input:focus { border-color: ${t.accent}; }
  .em-add-more-btn { background: transparent; border: 1px solid ${t.borderHover}; color: ${t.textMuted}; border-radius: 8px; padding: 0.6rem 1rem; font-size: 0.85rem; font-weight: 600; font-family: 'Sora', sans-serif; cursor: pointer; transition: all 0.15s; white-space: nowrap; }
  .em-add-more-btn:hover:not(:disabled) { border-color: ${t.accent}; color: ${t.accent}; }
  .em-add-more-btn.primary { border-color: ${t.accent}; color: ${t.accent}; }
  .em-add-more-btn.primary:hover:not(:disabled) { background: ${t.accent}; color: ${t.app}; }
  .em-add-more-btn:disabled { opacity: 0.35; cursor: not-allowed; }
  .em-pending-pills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
  .em-pending-pill { background: ${t.pillBg}; border: 1px solid ${t.accent}55; border-radius: 999px; padding: 3px 10px 3px 12px; font-size: 0.78rem; color: ${t.accent}; display: flex; align-items: center; gap: 6px; }

  .em-priority-list { max-width: 680px; margin: 0 auto; }
  .em-section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; }
  .em-section-title { font-family: 'Space Mono', monospace; font-size: 11px; letter-spacing: 0.2em; color: ${t.textFaint}; text-transform: uppercase; }
  .em-clear-done-btn { background: none; border: 1px solid ${t.border}; color: ${t.textFaint}; border-radius: 6px; padding: 4px 10px; font-size: 0.75rem; cursor: pointer; font-family: 'Sora', sans-serif; transition: all 0.15s; }
  .em-clear-done-btn:hover { border-color: #C0392B; color: #C0392B; }

  .em-priority-item { background: ${t.surface}; border: 1px solid ${t.border}; border-radius: 10px; margin-bottom: 8px; transition: all 0.2s; overflow: hidden; }
  .em-priority-item:hover { border-color: ${t.borderHover}; }
  .em-priority-item.done { opacity: 0.35; }
  .em-priority-item.done .em-priority-name { text-decoration: line-through; }
  .em-priority-row { display: flex; align-items: flex-start; gap: 14px; padding: 0.85rem 1rem; }
  .em-priority-num { font-family: 'Space Mono', monospace; font-size: 1.3rem; font-weight: 700; min-width: 34px; line-height: 1; color: ${t.rankColor}; flex-shrink: 0; }
  .em-priority-content { flex: 1; min-width: 0; }
  .em-priority-name { font-size: 0.93rem; font-weight: 600; color: ${t.text}; margin-bottom: 3px; }
  .em-priority-meta { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
  .em-priority-badge { font-size: 0.68rem; font-weight: 600; padding: 2px 7px; border-radius: 4px; letter-spacing: 0.05em; font-family: 'Space Mono', monospace; flex-shrink: 0; }
  .em-priority-reason { font-size: 0.76rem; color: ${t.textFaint}; font-style: italic; }
  .em-item-actions { display: flex; gap: 5px; align-items: center; flex-shrink: 0; }
  .em-done-btn { background: none; border: 1px solid ${t.border}; color: ${t.textFaint}; border-radius: 6px; padding: 4px 8px; font-size: 0.7rem; cursor: pointer; font-family: 'Space Mono', monospace; transition: all 0.15s; white-space: nowrap; }
  .em-done-btn:hover { border-color: #1D9E75; color: #1D9E75; }
  .em-done-btn.is-done:hover { border-color: ${t.textMuted}; color: ${t.textMuted}; }
  .em-remove-btn { background: none; border: 1px solid ${t.border}; color: ${t.textFaint}; border-radius: 6px; padding: 4px 7px; font-size: 0.7rem; cursor: pointer; font-family: 'Space Mono', monospace; transition: all 0.15s; }
  .em-remove-btn:hover { border-color: #C0392B; color: #C0392B; }
  .em-cal-btn { background: none; border: 1px solid ${t.calBorder}; color: ${t.calText}; border-radius: 6px; padding: 4px 8px; font-size: 0.7rem; cursor: pointer; font-family: 'Space Mono', monospace; transition: all 0.15s; white-space: nowrap; }
  .em-cal-btn:hover:not(:disabled) { background: ${t.calBtnBg}; }
  .em-cal-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  .em-cal-panel { background: ${t.calBg}; border-top: 1px solid ${t.calBorder}; padding: 0.9rem 1rem; display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-end; }
  .em-cal-field { display: flex; flex-direction: column; gap: 4px; }
  .em-cal-label { font-family: 'Space Mono', monospace; font-size: 9px; letter-spacing: 0.15em; text-transform: uppercase; color: ${t.calText}; opacity: 0.7; }
  .em-cal-input { background: ${t.surface}; border: 1px solid ${t.calBorder}; border-radius: 6px; padding: 5px 9px; font-size: 0.82rem; font-family: 'Sora', sans-serif; color: ${t.text}; outline: none; }
  .em-cal-input:focus { border-color: ${t.calText}; }
  .em-cal-actions { display: flex; gap: 6px; align-items: center; margin-left: auto; }
  .em-cal-confirm { background: ${t.calText}; color: ${t.app}; border: none; border-radius: 6px; padding: 6px 14px; font-size: 0.78rem; font-weight: 600; font-family: 'Sora', sans-serif; cursor: pointer; transition: all 0.15s; white-space: nowrap; }
  .em-cal-confirm:hover:not(:disabled) { opacity: 0.85; }
  .em-cal-confirm:disabled { opacity: 0.45; cursor: not-allowed; }
  .em-cal-cancel { background: none; border: 1px solid ${t.calBorder}; color: ${t.calText}; border-radius: 6px; padding: 5px 12px; font-size: 0.78rem; font-family: 'Sora', sans-serif; cursor: pointer; transition: all 0.15s; }
  .em-cal-cancel:hover { opacity: 0.7; }
  .em-cal-status { font-size: 0.76rem; color: ${t.calText}; font-family: 'Space Mono', monospace; letter-spacing: 0.04em; width: 100%; margin-top: -4px; }
  .em-cal-success { background: ${t.calSuccessBg}; border-top: 1px solid ${t.calBorder}; padding: 0.65rem 1rem; font-size: 0.78rem; color: ${t.calSuccessText}; font-family: 'Space Mono', monospace; display: flex; align-items: center; gap: 8px; }

  .em-footer-btns { display: flex; gap: 10px; justify-content: center; margin-top: 2rem; }
  .em-reset-btn { background: none; border: 1px solid ${t.border}; color: ${t.textFaint}; border-radius: 8px; padding: 0.5rem 1.2rem; font-size: 0.82rem; cursor: pointer; font-family: 'Sora', sans-serif; transition: all 0.15s; }
  .em-reset-btn:hover { border-color: ${t.textMuted}; color: ${t.text}; }
  .em-error { background: ${t.errorBg}; border: 1px solid ${t.errorBorder}; border-radius: 8px; padding: 0.75rem 1rem; color: ${t.errorText}; font-size: 0.83rem; margin-top: 0.75rem; text-align: center; }
  .em-adding-overlay { text-align: center; padding: 0.6rem 0 0; color: ${t.textMuted}; font-family: 'Space Mono', monospace; font-size: 0.78rem; letter-spacing: 0.08em; }
`;

const buildPrompt = (tasks, role, canDelegate) =>
  `You are an expert productivity coach analyzing tasks for a specific person.

${role ? `Their role/position: ${role}` : "No specific role provided."}
${!canDelegate ? "IMPORTANT: This person has NO direct reports and cannot delegate to anyone. Do NOT assign any tasks to the 'delegate' quadrant — use 'do_first' or 'eliminate' instead." : ""}

Categorize each task into the Eisenhower Matrix and provide a GLOBAL urgency score (1-100) across ALL tasks, where 100 = most urgent thing on the entire list. Use the person's role to determine what is truly important and urgent for their position.

For each task provide:
1. quadrant: "do_first" (Urgent+Important), "schedule" (Not Urgent+Important), ${canDelegate ? '"delegate" (Urgent+Not Important),' : ""} or "eliminate" (Not Urgent+Not Important)
2. reason: one sentence max, referencing their role if relevant
3. quadrantRank: priority order within its quadrant (1 = highest)
4. urgencyScore: global urgency score 1-100 across ALL tasks (higher = more urgent overall)

Tasks:
${tasks.map((t, i) => `${i + 1}. ${t}`).join("\n")}

Respond ONLY with a valid JSON array, no markdown, no preamble:
[{"task":"exact task name","quadrant":"do_first|schedule|${canDelegate ? "delegate|" : ""}eliminate","reason":"brief reason","quadrantRank":1,"urgencyScore":85}]`;

async function callAI(tasks, role, canDelegate) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
      "anthropic-version": "2023-06-01",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1000,
      messages: [{ role: "user", content: buildPrompt(tasks, role, canDelegate) }],
    }),
  });
  const data = await res.json();
  const text = data.content?.find((b) => b.type === "text")?.text || "";
  return JSON.parse(text.replace(/```json|```/g, "").trim());
}

async function addToCalendar(taskName, date, time, duration, notes) {
  const prompt = `Create a Google Calendar event for the following task. Use the calendar tools available to you.
Task: "${taskName}"
Date: ${date}
Time: ${time}
Duration: ${duration} minutes
Notes: ${notes || "Created via Signal task manager"}
Create the event now and confirm when done.`;

  const messages = [{ role: "user", content: prompt }];
  let rounds = 0;
  while (rounds < 5) {
    rounds++;
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5-20251001",
        max_tokens: 1000,
        messages,
        mcp_servers: [{ type: "url", url: "https://calendarmcp.googleapis.com/mcp/v1", name: "google-calendar" }],
      }),
    });
    const data = await res.json();
    if (!data.content) throw new Error("No response from AI");
    const toolUseBlocks = data.content.filter((b) => b.type === "tool_use");
    const textBlocks = data.content.filter((b) => b.type === "text");
    if (toolUseBlocks.length === 0) return textBlocks.map((b) => b.text).join(" ");
    messages.push({ role: "assistant", content: data.content });
    messages.push({ role: "user", content: toolUseBlocks.map((block) => ({ type: "tool_result", tool_use_id: block.id, content: "Tool executed successfully" })) });
  }
  throw new Error("Calendar operation timed out");
}

function getDefaults() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return { date: tomorrow.toISOString().split("T")[0], time: "09:00", duration: "60" };
}

function CalendarPanel({ task, onClose, isDark }) {
  const defaults = getDefaults();
  const [date, setDate] = useState(defaults.date);
  const [time, setTime] = useState(defaults.time);
  const [duration, setDuration] = useState(defaults.duration);
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState(null);
  const [statusMsg, setStatusMsg] = useState("");
  const t = isDark ? dark : light;

  const confirm = async () => {
    setStatus("loading"); setStatusMsg("Connecting to Google Calendar…");
    try {
      setStatusMsg("Creating event…");
      const result = await addToCalendar(task, date, time, duration, notes);
      setStatus("success"); setStatusMsg(result || "Event created successfully!");
    } catch (err) {
      setStatus("error"); setStatusMsg(err.message || "Failed to create event.");
    }
  };

  if (status === "success") return (
    <div className="em-cal-success">
      <span>✓</span><span style={{ flex: 1 }}>Added to Google Calendar</span>
      <button className="em-cal-cancel" onClick={onClose} style={{ fontSize: "0.7rem", padding: "3px 9px" }}>Done</button>
    </div>
  );

  return (
    <div className="em-cal-panel">
      <div className="em-cal-field"><label className="em-cal-label">Date</label><input className="em-cal-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} disabled={status === "loading"} /></div>
      <div className="em-cal-field"><label className="em-cal-label">Time</label><input className="em-cal-input" type="time" value={time} onChange={(e) => setTime(e.target.value)} disabled={status === "loading"} /></div>
      <div className="em-cal-field"><label className="em-cal-label">Duration (min)</label><input className="em-cal-input" type="number" value={duration} min="15" max="480" step="15" onChange={(e) => setDuration(e.target.value)} style={{ width: "80px" }} disabled={status === "loading"} /></div>
      <div className="em-cal-field" style={{ flex: 1, minWidth: "140px" }}><label className="em-cal-label">Notes</label><input className="em-cal-input" type="text" placeholder="Optional…" value={notes} onChange={(e) => setNotes(e.target.value)} style={{ width: "100%" }} disabled={status === "loading"} /></div>
      <div className="em-cal-actions">
        <button className="em-cal-cancel" onClick={onClose} disabled={status === "loading"}>Cancel</button>
        <button className="em-cal-confirm" onClick={confirm} disabled={status === "loading"}>{status === "loading" ? "Adding…" : "Add to Calendar"}</button>
      </div>
      {status === "loading" && <div className="em-cal-status">⟳ {statusMsg}</div>}
      {status === "error" && <div className="em-cal-status" style={{ color: t.errorText }}>✗ {statusMsg}</div>}
    </div>
  );
}

const CORRECT_PASSWORD = "gridauto123";

const passwordStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Sora:wght@300;400;600;700&display=swap');
  .pw-screen {
    min-height: 100vh; background: #0e0f11;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Sora', sans-serif; padding: 2rem;
  }
  .pw-box { width: 100%; max-width: 400px; text-align: center; }
  .pw-logo { font-size: 3rem; font-weight: 700; color: #EF9F27; letter-spacing: -0.04em; margin-bottom: 0.4rem; }
  .pw-sub { font-size: 0.88rem; color: #888780; margin-bottom: 2.5rem; font-weight: 300; }
  .pw-label { font-family: 'Space Mono', monospace; font-size: 10px; letter-spacing: 0.2em; text-transform: uppercase; color: #5a5855; margin-bottom: 0.5rem; text-align: left; }
  .pw-input {
    width: 100%; background: #1a1b1e; border: 1px solid #2e2e30;
    border-radius: 10px; padding: 0.85rem 1rem; font-size: 1rem;
    font-family: 'Sora', sans-serif; color: #e8e6e0; outline: none;
    transition: border-color 0.2s; margin-bottom: 0.75rem;
    text-align: center; letter-spacing: 0.1em; box-sizing: border-box;
  }
  .pw-input::placeholder { color: #3e3e40; letter-spacing: 0; }
  .pw-input:focus { border-color: #EF9F27; }
  .pw-input.error { border-color: #C0392B; }
  .pw-btn {
    width: 100%; background: #EF9F27; color: #0e0f11; border: none;
    border-radius: 10px; padding: 0.9rem; font-size: 1rem; font-weight: 700;
    font-family: 'Sora', sans-serif; cursor: pointer; transition: all 0.15s;
  }
  .pw-btn:hover { background: #FAC775; }
  .pw-btn:active { transform: scale(0.98); }
  .pw-error { margin-top: 0.75rem; font-size: 0.82rem; color: #F7C1C1; background: #501313; border: 1px solid #A32D2D; border-radius: 8px; padding: 0.6rem 1rem; }
`;

function PasswordGate({ onUnlock }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState(false);

  const attempt = () => {
    if (pw === CORRECT_PASSWORD) {
      onUnlock();
    } else {
      setError(true);
      setPw("");
    }
  };

  const onKey = (e) => { if (e.key === "Enter") attempt(); };

  return (
    <>
      <style>{passwordStyles}</style>
      <div className="pw-screen">
        <div className="pw-box">
          <div className="pw-logo">Signal</div>
          <div className="pw-sub">Enter your password to continue</div>
          <div className="pw-label">// Password</div>
          <input
            className={`pw-input${error ? " error" : ""}`}
            type="password"
            placeholder="••••••••••"
            value={pw}
            onChange={(e) => { setPw(e.target.value); setError(false); }}
            onKeyDown={onKey}
            autoFocus
          />
          <button className="pw-btn" onClick={attempt}>Enter →</button>
          {error && <div className="pw-error">Incorrect password. Try again.</div>}
        </div>
      </div>
    </>
  );
}

function SignalAppInner() {

  const [isDark, setIsDark] = useState(true);
  const [role, setRole] = useState("");
  const [canDelegate, setCanDelegate] = useState(true);
  const [inputVal, setInputVal] = useState("");
  const [tasks, setTasks] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [addMoreVal, setAddMoreVal] = useState("");
  const [pendingNew, setPendingNew] = useState([]);
  const [addingMore, setAddingMore] = useState(false);
  const [error, setError] = useState(null);
  const [openCalPanel, setOpenCalPanel] = useState(null);
  // Store role/delegate setting used at analysis time
  const [analysisRole, setAnalysisRole] = useState("");
  const [analysisCanDelegate, setAnalysisCanDelegate] = useState(true);

  const theme = isDark ? dark : light;

  const addTask = () => {
    const t = inputVal.trim();
    if (!t || tasks.includes(t)) return;
    setTasks((p) => [...p, t]); setInputVal("");
  };
  const removeTaskPre = (t) => setTasks((p) => p.filter((x) => x !== t));
  const onInitialKey = (e) => { if (e.key === "Enter") addTask(); };

  const analyze = async () => {
    if (!tasks.length) return;
    setLoading(true); setError(null); setResult(null);
    setAnalysisRole(role); setAnalysisCanDelegate(canDelegate);
    try {
      const parsed = await callAI(tasks, role, canDelegate);
      // If no delegate, remap any delegate to do_first
      const fixed = parsed.map((r) => ({
        ...r,
        quadrant: (!canDelegate && r.quadrant === "delegate") ? "do_first" : r.quadrant,
        done: false,
      }));
      setResult(fixed);
    } catch { setError("Analysis failed. Please try again."); }
    finally { setLoading(false); }
  };

  const queueNew = () => {
    const t = addMoreVal.trim();
    if (!t || pendingNew.includes(t) || result?.some((r) => r.task === t)) return;
    setPendingNew((p) => [...p, t]); setAddMoreVal("");
  };
  const removePending = (t) => setPendingNew((p) => p.filter((x) => x !== t));
  const onAddMoreKey = (e) => { if (e.key === "Enter") queueNew(); };

  const analyzeMore = async () => {
    if (!pendingNew.length) return;
    setAddingMore(true); setError(null);
    try {
      const parsed = await callAI(pendingNew, analysisRole, analysisCanDelegate);
      const newItems = parsed.map((r) => ({
        ...r,
        quadrant: (!analysisCanDelegate && r.quadrant === "delegate") ? "do_first" : r.quadrant,
        done: false,
      }));
      setResult((prev) => {
        const merged = [...prev, ...newItems];
        const byQ = {};
        merged.forEach((item) => { byQ[item.quadrant] = byQ[item.quadrant] || []; byQ[item.quadrant].push(item); });
        return Object.values(byQ).flatMap((items) => items.map((item, i) => ({ ...item, quadrantRank: i + 1 })));
      });
      setTasks((p) => [...p, ...pendingNew]); setPendingNew([]);
    } catch { setError("Failed to analyze new tasks."); }
    finally { setAddingMore(false); }
  };

  const toggleDone = (taskName) => setResult((p) => p.map((r) => r.task === taskName ? { ...r, done: !r.done } : r));
  const removeTask = (taskName) => {
    setResult((p) => p.filter((r) => r.task !== taskName));
    setTasks((p) => p.filter((t) => t !== taskName));
    if (openCalPanel === taskName) setOpenCalPanel(null);
  };
  const clearDone = () => {
    const doneNames = result.filter((r) => r.done).map((r) => r.task);
    setResult((p) => p.filter((r) => !r.done));
    setTasks((p) => p.filter((t) => !doneNames.includes(t)));
  };
  const reset = () => { setResult(null); setTasks([]); setError(null); setPendingNew([]); setAddMoreVal(""); setOpenCalPanel(null); };

  const getQ = (q) => (result || []).filter((r) => r.quadrant === q).sort((a, b) => (b.urgencyScore || 0) - (a.urgencyScore || 0));

  // Sort by urgency score globally (descending)
  const priorityList = result
    ? [...result].sort((a, b) => (b.urgencyScore || 0) - (a.urgencyScore || 0))
    : [];

  const doneCount = result ? result.filter((r) => r.done).length : 0;
  const totalCount = result ? result.length : 0;
  let globalRank = 0;

  const qBadgeBg = (q) => isDark ? QUADRANTS[q].darkBg : QUADRANTS[q].lightBg;
  const qBadgeColor = (q) => isDark ? QUADRANTS[q].darkColor : QUADRANTS[q].lightColor;
  const toggleCalPanel = (taskName) => setOpenCalPanel((p) => p === taskName ? null : taskName);

  const matrixClass = analysisCanDelegate ? "with-delegate" : "no-delegate";

  return (
    <>
      <style>{buildStyles(theme)}</style>
      <div className="em-app">
        <div className="em-header">
          <div className="em-eyebrow">Cut through the noise</div>
          <h1 className="em-title"><span>Signal</span></h1>
          <p className="em-subtitle">AI-powered task prioritization — find the signal, drop the noise</p>
          <button className="em-theme-toggle" onClick={() => setIsDark((d) => !d)}>{isDark ? "☀ Light" : "☾ Dark"}</button>
        </div>

        {!result && !loading && (
          <>
            {/* Role setup */}
            <div className="em-role-section">
              <div className="em-role-label">// Your context</div>
              <div className="em-role-row">
                <input
                  className="em-role-input"
                  placeholder="Your role or position (e.g. 'Sales Manager', 'Solo contractor', 'CEO')"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                />
              </div>
              <div className="em-delegate-toggle">
                <button
                  className={`em-toggle-track${canDelegate ? " on" : ""}`}
                  onClick={() => setCanDelegate((d) => !d)}
                >
                  <div className="em-toggle-thumb" />
                </button>
                <span className="em-toggle-label">
                  {canDelegate
                    ? <>I <span>have</span> people I can delegate to</>
                    : <>I <span>don't</span> have anyone to delegate to</>}
                </span>
              </div>
            </div>

            {/* Task input */}
            <div className="em-input-section">
              <div className="em-input-row">
                <input className="em-input" placeholder="Enter a task (e.g. 'Respond to client emails')" value={inputVal} onChange={(e) => setInputVal(e.target.value)} onKeyDown={onInitialKey} />
                <button className="em-add-btn" onClick={addTask}>+</button>
              </div>
              <div className="em-task-pills">
                {tasks.length === 0 && <span style={{ fontSize: "0.8rem", color: theme.textDim, fontStyle: "italic", padding: "4px 0" }}>Add tasks above, then click Analyze</span>}
                {tasks.map((t) => (
                  <div key={t} className="em-pill">{t}<button className="em-pill-remove" onClick={() => removeTaskPre(t)}>×</button></div>
                ))}
              </div>
              <button className="em-analyze-btn" onClick={analyze} disabled={!tasks.length}>
                Analyze {tasks.length > 0 ? `${tasks.length} Task${tasks.length > 1 ? "s" : ""}` : "Tasks"} with AI →
              </button>
              {error && <div className="em-error">{error}</div>}
            </div>
          </>
        )}

        {loading && (
          <div className="em-loading">Finding the signal<span className="em-loading-dot">.</span><span className="em-loading-dot">.</span><span className="em-loading-dot">.</span></div>
        )}

        {result && (
          <>
            {/* Context bar */}
            <div className="em-context-bar">
              {analysisRole && <div className="em-context-tag">Role: <span>{analysisRole}</span></div>}
              <div className="em-context-tag">{analysisCanDelegate ? "✓ Can delegate" : "✕ No delegation"}</div>
            </div>

            <div className="em-stats">
              <div className="em-stat"><span className="em-stat-num">{totalCount}</span> total</div>
              <div className="em-stat"><span className="em-stat-num">{doneCount}</span> completed</div>
              <div className="em-stat"><span className="em-stat-num">{totalCount - doneCount}</span> remaining</div>
            </div>

            {/* Matrix */}
            <div className="em-matrix">
              <div className={`em-matrix-labels ${matrixClass}`}>
                <div />
                <div className="em-axis-label">🔴 Urgent</div>
                <div className="em-axis-label">🔵 Not Urgent</div>
              </div>
              <div className={`em-matrix-body ${matrixClass}`}>
                {/* Row 1: Important */}
                <div className="em-side-label"><span className="em-side-label-text">✦ Important</span></div>
                {["do_first", "schedule"].map((q) => {
                  const qd = QUADRANTS[q];
                  return (
                    <div key={q} className="em-quadrant">
                      <div className="em-q-header">
                        <div className="em-q-icon" style={{ background: qBadgeBg(q), color: qBadgeColor(q) }}>{qd.icon}</div>
                        <div><div className="em-q-title" style={{ color: qBadgeColor(q) }}>{qd.label}</div><div className="em-q-sub">{qd.sub}</div></div>
                      </div>
                      {getQ(q).length === 0 && <div className="em-empty">No tasks here</div>}
                      {getQ(q).map((t, i) => (
                        <div key={t.task} className="em-task-item">
                          <span className="em-task-num">{i + 1}.</span>
                          <div className="em-task-body">
                            <div className={`em-task-name${t.done ? " em-task-done-style" : ""}`}>{t.task}</div>
                            {!t.done && <div className="em-task-reason">{t.reason}</div>}
                          </div>
                          <button className="em-task-x" onClick={() => removeTask(t.task)}>✕</button>
                        </div>
                      ))}
                    </div>
                  );
                })}

                {/* Row 2: Not Important */}
                <div className="em-side-label"><span className="em-side-label-text">◇ Not Important</span></div>
                {analysisCanDelegate ? (
                  // With delegate: two columns
                  ["delegate", "eliminate"].map((q) => {
                    const qd = QUADRANTS[q];
                    return (
                      <div key={q} className="em-quadrant">
                        <div className="em-q-header">
                          <div className="em-q-icon" style={{ background: qBadgeBg(q), color: qBadgeColor(q) }}>{qd.icon}</div>
                          <div><div className="em-q-title" style={{ color: qBadgeColor(q) }}>{qd.label}</div><div className="em-q-sub">{qd.sub}</div></div>
                        </div>
                        {getQ(q).length === 0 && <div className="em-empty">No tasks here</div>}
                        {getQ(q).map((t, i) => (
                          <div key={t.task} className="em-task-item">
                            <span className="em-task-num">{i + 1}.</span>
                            <div className="em-task-body">
                              <div className={`em-task-name${t.done ? " em-task-done-style" : ""}`}>{t.task}</div>
                              {!t.done && <div className="em-task-reason">{t.reason}</div>}
                            </div>
                            <button className="em-task-x" onClick={() => removeTask(t.task)}>✕</button>
                          </div>
                        ))}
                      </div>
                    );
                  })
                ) : (
                  // No delegate: eliminate spans full width
                  <div className="em-quadrant em-quadrant-fullrow">
                    <div className="em-q-header">
                      <div className="em-q-icon" style={{ background: qBadgeBg("eliminate"), color: qBadgeColor("eliminate") }}>{QUADRANTS.eliminate.icon}</div>
                      <div><div className="em-q-title" style={{ color: qBadgeColor("eliminate") }}>{QUADRANTS.eliminate.label}</div><div className="em-q-sub">{QUADRANTS.eliminate.sub}</div></div>
                    </div>
                    {getQ("eliminate").length === 0 && <div className="em-empty">No tasks here</div>}
                    {getQ("eliminate").map((t, i) => (
                      <div key={t.task} className="em-task-item">
                        <span className="em-task-num">{i + 1}.</span>
                        <div className="em-task-body">
                          <div className={`em-task-name${t.done ? " em-task-done-style" : ""}`}>{t.task}</div>
                          {!t.done && <div className="em-task-reason">{t.reason}</div>}
                        </div>
                        <button className="em-task-x" onClick={() => removeTask(t.task)}>✕</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Add more */}
            <div className="em-add-more-bar">
              <div className="em-add-more-label">// Add more tasks to this signal</div>
              <div className="em-add-more-row">
                <input className="em-add-more-input" placeholder="New task to add…" value={addMoreVal} onChange={(e) => setAddMoreVal(e.target.value)} onKeyDown={onAddMoreKey} disabled={addingMore} />
                <button className="em-add-more-btn" onClick={queueNew} disabled={!addMoreVal.trim() || addingMore}>+ Queue</button>
                <button className={`em-add-more-btn${pendingNew.length > 0 ? " primary" : ""}`} onClick={analyzeMore} disabled={!pendingNew.length || addingMore}>
                  {addingMore ? "Analyzing…" : `Analyze ${pendingNew.length > 0 ? pendingNew.length + " New →" : "New →"}`}
                </button>
              </div>
              {pendingNew.length > 0 && (
                <div className="em-pending-pills">
                  {pendingNew.map((t) => <div key={t} className="em-pending-pill">{t}<button className="em-pill-remove" onClick={() => removePending(t)}>×</button></div>)}
                </div>
              )}
              {addingMore && <div className="em-adding-overlay">Reading the signal<span className="em-loading-dot">.</span><span className="em-loading-dot">.</span><span className="em-loading-dot">.</span></div>}
              {error && <div className="em-error">{error}</div>}
            </div>

            {/* Priority list — sorted by global urgency score */}
            <div className="em-priority-list">
              <div className="em-section-header">
                <div className="em-section-title">// Priority Action List</div>
                {doneCount > 0 && <button className="em-clear-done-btn" onClick={clearDone}>Clear {doneCount} completed</button>}
              </div>

              {priorityList.map((t) => {
                const qd = QUADRANTS[t.quadrant];
                if (!t.done) globalRank++;
                const rankLabel = t.done ? "✓" : String(globalRank).padStart(2, "0");
                const showCalBtn = ["do_first", "schedule"].includes(t.quadrant);
                const isCalOpen = openCalPanel === t.task;
                return (
                  <div key={t.task} className={`em-priority-item${t.done ? " done" : ""}`}>
                    <div className="em-priority-row">
                      <div className="em-priority-num">{rankLabel}</div>
                      <div className="em-priority-content">
                        <div className="em-priority-name">{t.task}</div>
                        {!t.done && (
                          <div className="em-priority-meta">
                            <span className="em-priority-badge" style={{ background: qBadgeBg(t.quadrant), color: qBadgeColor(t.quadrant) }}>{qd.label}</span>
                            <span className="em-priority-reason">{t.reason}</span>
                          </div>
                        )}
                      </div>
                      <div className="em-item-actions">
                        {showCalBtn && !t.done && (
                          <button className="em-cal-btn" onClick={() => toggleCalPanel(t.task)}>{isCalOpen ? "✕ Cal" : "📅 Cal"}</button>
                        )}
                        <button className={`em-done-btn${t.done ? " is-done" : ""}`} onClick={() => toggleDone(t.task)}>{t.done ? "Undo" : "✓ Done"}</button>
                        <button className="em-remove-btn" onClick={() => removeTask(t.task)}>✕</button>
                      </div>
                    </div>
                    {isCalOpen && !t.done && <CalendarPanel task={t.task} onClose={() => setOpenCalPanel(null)} isDark={isDark} />}
                  </div>
                );
              })}

              <div className="em-footer-btns">
                <button className="em-reset-btn" onClick={reset}>↩ Start over</button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default function SignalApp() {
  const [unlocked, setUnlocked] = useState(false);
  if (!unlocked) return <PasswordGate onUnlock={() => setUnlocked(true)} />;
  return <SignalAppInner />;
}