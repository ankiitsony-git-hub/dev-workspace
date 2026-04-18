import { useState, useEffect, useRef, useCallback } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700;800&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0d12;
    --bg2: #0f1318;
    --bg3: #141920;
    --bg4: #1a2130;
    --border: #1e2a3a;
    --border2: #243040;
    --blue: #4d9fff;
    --blue-dim: #1a3a5c;
    --green: #3fb950;
    --green-dim: #0f2d16;
    --amber: #f0a84e;
    --amber-dim: #2d1e08;
    --red: #f85149;
    --red-dim: #2d0f0e;
    --purple: #a78bfa;
    --purple-dim: #1e1535;
    --text: #e6edf3;
    --text2: #8b949e;
    --text3: #484f58;
    --mono: 'JetBrains Mono', monospace;
    --sans: 'Syne', sans-serif;
  }

  body, #root { height: 100%; }

  .app {
    display: flex;
    height: 100vh;
    background: var(--bg);
    font-family: var(--mono);
    color: var(--text);
    overflow: hidden;
  }

  /* ── SIDEBAR ── */
  .sidebar {
    width: 64px;
    background: var(--bg2);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 16px 0;
    gap: 4px;
    flex-shrink: 0;
  }

  .sidebar-logo {
    width: 36px;
    height: 36px;
    background: linear-gradient(135deg, var(--blue), var(--purple));
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--sans);
    font-weight: 800;
    font-size: 14px;
    color: white;
    margin-bottom: 16px;
    cursor: pointer;
    flex-shrink: 0;
  }

  .sidebar-divider {
    width: 32px;
    height: 1px;
    background: var(--border);
    margin: 6px 0;
  }

  .nav-btn {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    border: none;
    background: transparent;
    color: var(--text3);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s ease;
    position: relative;
  }

  .nav-btn:hover { background: var(--bg4); color: var(--text2); }
  .nav-btn.active { background: var(--blue-dim); color: var(--blue); }

  .nav-btn svg { width: 20px; height: 20px; }

  .sidebar-bottom {
    margin-top: auto;
  }

  /* ── MAIN ── */
  .main {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-width: 0;
  }

  /* ── TOPBAR ── */
  .topbar {
    height: 52px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    padding: 0 24px;
    gap: 12px;
    background: var(--bg2);
    flex-shrink: 0;
  }

  .topbar-title {
    font-family: var(--sans);
    font-size: 15px;
    font-weight: 600;
    color: var(--text);
  }

  .topbar-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--green);
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }

  .topbar-badge {
    margin-left: auto;
    font-size: 11px;
    color: var(--text3);
    font-family: var(--mono);
  }

  /* ── CONTENT ── */
  .content {
    flex: 1;
    overflow-y: auto;
    padding: 24px;
    scrollbar-width: thin;
    scrollbar-color: var(--border2) transparent;
  }

  .content::-webkit-scrollbar { width: 4px; }
  .content::-webkit-scrollbar-track { background: transparent; }
  .content::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 2px; }

  /* ── AI HELPER ── */
  .ai-layout {
    display: grid;
    grid-template-rows: 1fr auto;
    height: 100%;
    gap: 16px;
  }

  .messages-area {
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 16px;
    scrollbar-width: thin;
    scrollbar-color: var(--border2) transparent;
  }

  .messages-area::-webkit-scrollbar { width: 4px; }
  .messages-area::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 2px; }

  .msg {
    display: flex;
    gap: 12px;
    animation: fadeIn 0.2s ease;
  }

  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

  .msg-avatar {
    width: 30px;
    height: 30px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: 600;
    flex-shrink: 0;
    font-family: var(--sans);
  }

  .msg-avatar.user { background: var(--blue-dim); color: var(--blue); }
  .msg-avatar.ai { background: var(--purple-dim); color: var(--purple); }

  .msg-body { flex: 1; min-width: 0; }

  .msg-role {
    font-size: 11px;
    color: var(--text3);
    margin-bottom: 6px;
    font-family: var(--sans);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  .msg-text {
    font-size: 13px;
    line-height: 1.7;
    color: var(--text);
    white-space: pre-wrap;
    word-break: break-word;
  }

  .code-block {
    position: relative;
    background: var(--bg3);
    border: 1px solid var(--border);
    border-radius: 8px;
    margin: 10px 0;
    overflow: hidden;
  }

  .code-block-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 14px;
    border-bottom: 1px solid var(--border);
    background: var(--bg4);
  }

  .code-lang {
    font-size: 11px;
    color: var(--text3);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    font-family: var(--sans);
  }

  .copy-btn {
    font-size: 11px;
    color: var(--text2);
    background: transparent;
    border: 1px solid var(--border2);
    border-radius: 5px;
    padding: 3px 10px;
    cursor: pointer;
    font-family: var(--mono);
    transition: all 0.15s;
  }

  .copy-btn:hover { background: var(--bg4); color: var(--text); border-color: var(--border2); }
  .copy-btn.copied { color: var(--green); border-color: var(--green-dim); }

  .code-block pre {
    padding: 14px;
    font-size: 12.5px;
    line-height: 1.6;
    color: var(--text);
    overflow-x: auto;
    font-family: var(--mono);
  }

  .ai-input-area {
    border: 1px solid var(--border2);
    border-radius: 12px;
    background: var(--bg3);
    transition: border-color 0.15s;
  }

  .ai-input-area:focus-within { border-color: var(--blue); }

  .ai-input-area textarea {
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
    color: var(--text);
    font-family: var(--mono);
    font-size: 13px;
    padding: 14px 16px;
    resize: none;
    min-height: 80px;
    max-height: 200px;
    line-height: 1.6;
  }

  .ai-input-area textarea::placeholder { color: var(--text3); }

  .ai-input-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 12px;
    border-top: 1px solid var(--border);
  }

  .hint-text { font-size: 11px; color: var(--text3); }

  .send-btn {
    background: var(--blue);
    color: white;
    border: none;
    border-radius: 8px;
    padding: 7px 18px;
    font-family: var(--mono);
    font-size: 12px;
    cursor: pointer;
    transition: all 0.15s;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .send-btn:hover { background: #5dabff; }
  .send-btn:disabled { opacity: 0.5; cursor: not-allowed; }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 60px 0;
    color: var(--text3);
  }

  .empty-icon {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    background: var(--bg3);
    border: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .empty-title {
    font-family: var(--sans);
    font-size: 15px;
    color: var(--text2);
    font-weight: 600;
  }

  .empty-subtitle { font-size: 12px; text-align: center; max-width: 280px; }

  .suggestions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: center;
    margin-top: 8px;
  }

  .suggestion-chip {
    background: var(--bg3);
    border: 1px solid var(--border2);
    border-radius: 20px;
    padding: 5px 14px;
    font-size: 11.5px;
    color: var(--text2);
    cursor: pointer;
    transition: all 0.15s;
  }

  .suggestion-chip:hover { background: var(--bg4); border-color: var(--blue); color: var(--blue); }

  /* ── SNIPPETS ── */
  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  .page-title {
    font-family: var(--sans);
    font-size: 20px;
    font-weight: 700;
    color: var(--text);
  }

  .page-subtitle {
    font-size: 12px;
    color: var(--text3);
    margin-top: 3px;
  }

  .action-btn {
    background: var(--blue-dim);
    color: var(--blue);
    border: 1px solid #1e4a7a;
    border-radius: 8px;
    padding: 8px 16px;
    font-family: var(--mono);
    font-size: 12px;
    cursor: pointer;
    transition: all 0.15s;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .action-btn:hover { background: #1e3d5c; }

  .danger-btn {
    background: var(--red-dim);
    color: var(--red);
    border: 1px solid #3d1410;
    border-radius: 8px;
    padding: 6px 12px;
    font-family: var(--mono);
    font-size: 11px;
    cursor: pointer;
    transition: all 0.15s;
  }

  .danger-btn:hover { background: #3d1812; }

  .ghost-btn {
    background: transparent;
    color: var(--text3);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 6px 12px;
    font-family: var(--mono);
    font-size: 11px;
    cursor: pointer;
    transition: all 0.15s;
  }

  .ghost-btn:hover { background: var(--bg4); color: var(--text2); }

  .snippets-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 16px;
  }

  .snippet-card {
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
    transition: border-color 0.15s;
    animation: fadeIn 0.2s ease;
  }

  .snippet-card:hover { border-color: var(--border2); }

  .snippet-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    border-bottom: 1px solid var(--border);
  }

  .snippet-title {
    font-family: var(--sans);
    font-size: 13px;
    font-weight: 600;
    color: var(--text);
  }

  .snippet-lang-badge {
    font-size: 10px;
    padding: 2px 8px;
    border-radius: 20px;
    background: var(--bg4);
    color: var(--text3);
    border: 1px solid var(--border);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .snippet-code {
    padding: 14px 16px;
    font-size: 12px;
    line-height: 1.5;
    color: var(--text2);
    font-family: var(--mono);
    max-height: 140px;
    overflow-y: auto;
    background: var(--bg3);
    white-space: pre;
    scrollbar-width: thin;
    scrollbar-color: var(--border2) transparent;
  }

  .snippet-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 16px;
    gap: 8px;
  }

  .snippet-date { font-size: 11px; color: var(--text3); }

  /* ── MODAL ── */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    animation: fadeIn 0.15s ease;
  }

  .modal {
    background: var(--bg2);
    border: 1px solid var(--border2);
    border-radius: 14px;
    padding: 24px;
    width: 560px;
    max-width: 95vw;
    max-height: 90vh;
    overflow-y: auto;
    animation: slideUp 0.2s ease;
  }

  @keyframes slideUp { from { transform: translateY(16px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }

  .modal-title {
    font-family: var(--sans);
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 20px;
    color: var(--text);
  }

  .field { margin-bottom: 16px; }

  .field label {
    display: block;
    font-size: 11px;
    color: var(--text3);
    margin-bottom: 6px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    font-family: var(--sans);
  }

  .field input, .field select, .field textarea {
    width: 100%;
    background: var(--bg3);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 10px 14px;
    color: var(--text);
    font-family: var(--mono);
    font-size: 13px;
    outline: none;
    transition: border-color 0.15s;
  }

  .field input:focus, .field select:focus, .field textarea:focus {
    border-color: var(--blue);
  }

  .field select { appearance: none; cursor: pointer; }

  .field textarea { resize: vertical; min-height: 120px; }

  .modal-actions { display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px; }

  .primary-btn {
    background: var(--blue);
    color: white;
    border: none;
    border-radius: 8px;
    padding: 9px 20px;
    font-family: var(--mono);
    font-size: 12px;
    cursor: pointer;
    transition: all 0.15s;
  }

  .primary-btn:hover { background: #5dabff; }

  /* ── LEARNING TRACKER ── */
  .stats-row {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    margin-bottom: 24px;
  }

  .stat-card {
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
    position: relative;
    overflow: hidden;
  }

  .stat-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
  }

  .stat-card.blue::before { background: var(--blue); }
  .stat-card.green::before { background: var(--green); }
  .stat-card.amber::before { background: var(--amber); }

  .stat-label {
    font-size: 11px;
    color: var(--text3);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    font-family: var(--sans);
    margin-bottom: 8px;
  }

  .stat-value {
    font-family: var(--sans);
    font-size: 28px;
    font-weight: 800;
    color: var(--text);
    line-height: 1;
  }

  .stat-card.blue .stat-value { color: var(--blue); }
  .stat-card.green .stat-value { color: var(--green); }
  .stat-card.amber .stat-value { color: var(--amber); }

  .progress-bar-outer {
    width: 100%;
    height: 4px;
    background: var(--bg4);
    border-radius: 2px;
    margin-top: 8px;
    overflow: hidden;
  }

  .progress-bar-inner {
    height: 100%;
    border-radius: 2px;
    background: var(--green);
    transition: width 0.5s ease;
  }

  .topics-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .topic-row {
    display: flex;
    align-items: center;
    gap: 14px;
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 12px 16px;
    transition: border-color 0.15s;
    animation: fadeIn 0.2s ease;
  }

  .topic-row:hover { border-color: var(--border2); }

  .check-btn {
    width: 22px;
    height: 22px;
    border-radius: 6px;
    border: 2px solid var(--border2);
    background: transparent;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.15s;
    flex-shrink: 0;
  }

  .check-btn.done {
    background: var(--green);
    border-color: var(--green);
  }

  .topic-info { flex: 1; min-width: 0; }

  .topic-name {
    font-size: 13px;
    font-family: var(--sans);
    font-weight: 500;
    color: var(--text);
  }

  .topic-name.done {
    text-decoration: line-through;
    color: var(--text3);
  }

  .topic-meta {
    font-size: 11px;
    color: var(--text3);
    margin-top: 2px;
    display: flex;
    gap: 10px;
  }

  .category-pill {
    display: inline-flex;
    align-items: center;
    padding: 1px 8px;
    border-radius: 20px;
    font-size: 10px;
    font-family: var(--sans);
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .cat-web { background: var(--blue-dim); color: var(--blue); }
  .cat-dsa { background: var(--purple-dim); color: var(--purple); }
  .cat-ai { background: var(--amber-dim); color: var(--amber); }
  .cat-system { background: var(--red-dim); color: var(--red); }
  .cat-tools { background: var(--green-dim); color: var(--green); }

  /* ── SETTINGS ── */
  .settings-section {
    background: var(--bg2);
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
    margin-bottom: 20px;
  }

  .settings-section-title {
    padding: 14px 20px;
    border-bottom: 1px solid var(--border);
    font-family: var(--sans);
    font-size: 13px;
    font-weight: 600;
    color: var(--text2);
    background: var(--bg3);
  }

  .settings-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
  }

  .settings-row:last-child { border-bottom: none; }

  .settings-label {
    font-size: 13px;
    color: var(--text);
    font-family: var(--sans);
  }

  .settings-desc {
    font-size: 11px;
    color: var(--text3);
    margin-top: 2px;
  }

  .settings-input {
    background: var(--bg3);
    border: 1px solid var(--border2);
    border-radius: 8px;
    padding: 8px 12px;
    color: var(--text);
    font-family: var(--mono);
    font-size: 12px;
    outline: none;
    width: 260px;
    transition: border-color 0.15s;
  }

  .settings-input:focus { border-color: var(--blue); }

  .toggle {
    width: 40px;
    height: 22px;
    border-radius: 11px;
    background: var(--bg4);
    border: 1px solid var(--border2);
    cursor: pointer;
    position: relative;
    transition: background 0.2s;
    flex-shrink: 0;
  }

  .toggle::after {
    content: '';
    position: absolute;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--text3);
    top: 2px;
    left: 2px;
    transition: all 0.2s;
  }

  .toggle.on { background: var(--green-dim); border-color: var(--green); }
  .toggle.on::after { left: 18px; background: var(--green); }

  .save-settings-btn {
    background: var(--blue);
    color: white;
    border: none;
    border-radius: 8px;
    padding: 10px 24px;
    font-family: var(--mono);
    font-size: 13px;
    cursor: pointer;
    transition: all 0.15s;
    display: block;
    margin-top: 4px;
  }

  .save-settings-btn:hover { background: #5dabff; }

  .info-banner {
    background: var(--blue-dim);
    border: 1px solid #1e3d5c;
    border-radius: 10px;
    padding: 12px 16px;
    font-size: 12px;
    color: #7ab8f5;
    margin-bottom: 20px;
    display: flex;
    align-items: flex-start;
    gap: 10px;
    line-height: 1.6;
  }

  .filter-row {
    display: flex;
    gap: 8px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }

  .filter-chip {
    padding: 5px 14px;
    border-radius: 20px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--text3);
    font-size: 11.5px;
    font-family: var(--mono);
    cursor: pointer;
    transition: all 0.15s;
  }

  .filter-chip.active { background: var(--blue-dim); border-color: #1e4a7a; color: var(--blue); }
  .filter-chip:hover:not(.active) { background: var(--bg4); color: var(--text2); }

  .loading-dots {
    display: inline-flex;
    gap: 4px;
    align-items: center;
  }

  .loading-dots span {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--purple);
    animation: dot-bounce 1.2s infinite ease-in-out;
  }

  .loading-dots span:nth-child(2) { animation-delay: 0.2s; }
  .loading-dots span:nth-child(3) { animation-delay: 0.4s; }

  @keyframes dot-bounce {
    0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
    40% { transform: scale(1); opacity: 1; }
  }

  .typing-cursor::after {
    content: '▋';
    animation: blink 1s infinite;
    color: var(--blue);
    font-size: 14px;
  }

  @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }

  .section-divider {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 24px 0 20px;
    color: var(--text3);
    font-size: 11px;
    font-family: var(--sans);
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .section-divider::before, .section-divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
  }

  .toast {
    position: fixed;
    bottom: 24px;
    right: 24px;
    background: var(--bg3);
    border: 1px solid var(--border2);
    border-radius: 10px;
    padding: 12px 16px;
    font-size: 12px;
    color: var(--text);
    display: flex;
    align-items: center;
    gap: 8px;
    z-index: 200;
    animation: slideUp 0.2s ease;
    box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  }

  .toast.success { border-color: var(--green-dim); }
  .toast.success .toast-dot { background: var(--green); }
  .toast-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--blue); }
`;

// ── ICONS ──
const Icon = {
  AI: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 6v6l4 2"/><circle cx="19" cy="5" r="3"/>
    </svg>
  ),
  Snippets: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  Tracker: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  ),
  Settings: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  ),
  Plus: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  ),
  Check: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  Trash: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>
    </svg>
  ),
  Copy: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
    </svg>
  ),
  Send: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  ),
  Info: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{width:16,height:16,flexShrink:0}}>
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
    </svg>
  ),
  Close: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
};

// ── HELPERS ──
const LS = {
  get: (k, def) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def; } catch { return def; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};

function useToast() {
  const [toast, setToast] = useState(null);
  const show = useCallback((msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  }, []);
  return [toast, show];
}

function renderContent(text) {
  const codeBlockRegex = /```(\w+)?\n?([\s\S]*?)```/g;
  const parts = [];
  let last = 0, m;
  while ((m = codeBlockRegex.exec(text)) !== null) {
    if (m.index > last) parts.push({ type: "text", content: text.slice(last, m.index) });
    parts.push({ type: "code", lang: m[1] || "code", content: m[2].trim() });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ type: "text", content: text.slice(last) });
  return parts;
}

function CodeBlock({ lang, content }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(content).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="code-block">
      <div className="code-block-header">
        <span className="code-lang">{lang}</span>
        <button className={`copy-btn${copied ? " copied" : ""}`} onClick={copy}>
          {copied ? "✓ copied" : "copy"}
        </button>
      </div>
      <pre>{content}</pre>
    </div>
  );
}

function MessageBubble({ msg }) {
  const parts = renderContent(msg.content);
  return (
    <div className="msg">
      <div className={`msg-avatar ${msg.role}`}>{msg.role === "user" ? "U" : "AI"}</div>
      <div className="msg-body">
        <div className="msg-role">{msg.role === "user" ? "You" : "DevAI"}</div>
        {parts.map((p, i) =>
          p.type === "code" ? <CodeBlock key={i} lang={p.lang} content={p.content} /> :
          <div key={i} className="msg-text">{p.content}</div>
        )}
      </div>
    </div>
  );
}

// ── AI HELPER ──
const SUGGESTIONS = [
  "Explain useEffect in React",
  "Write a debounce function",
  "How to center a div in CSS?",
  "Explain async/await",
  "Binary search in Python",
  "What is Big O notation?",
];

function AIHelper({ apiKey, showToast }) {
  const [messages, setMessages] = useState(() => LS.get("ai_messages", []));
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streaming, setStreaming] = useState("");
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    LS.set("ai_messages", messages.slice(-40));
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streaming]);

  const send = async (question) => {
    const q = (question || input).trim();
    if (!q || loading) return;
    if (!apiKey) { showToast("Add your API key in Settings first", "error"); return; }

    const userMsg = { role: "user", content: q };
    const newMsgs = [...messages, userMsg];
    setMessages(newMsgs);
    setInput("");
    setLoading(true);
    setStreaming("");

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          system: "You are DevAI, a concise expert coding assistant. Answer programming questions clearly. Use code blocks with language tags for all code examples. Be practical and direct.",
          messages: newMsgs.map(m => ({ role: m.role, content: m.content })),
          stream: true,
        }),
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let full = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        for (const line of chunk.split("\n")) {
          if (line.startsWith("data: ")) {
            try {
              const d = JSON.parse(line.slice(6));
              if (d.type === "content_block_delta" && d.delta?.type === "text_delta") {
                full += d.delta.text;
                setStreaming(full);
              }
            } catch {}
          }
        }
      }

      setMessages(prev => [...prev, { role: "assistant", content: full }]);
      setStreaming("");
    } catch (e) {
      setMessages(prev => [...prev, { role: "assistant", content: "Error: " + (e.message || "Something went wrong. Check your API key in Settings.") }]);
      setStreaming("");
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  const clearChat = () => {
    setMessages([]);
    LS.set("ai_messages", []);
    showToast("Chat cleared");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 16 }}>
      <div className="page-header">
        <div>
          <div className="page-title">AI Code Helper</div>
          <div className="page-subtitle">Powered by Claude — ask anything about code</div>
        </div>
        {messages.length > 0 && (
          <button className="ghost-btn" onClick={clearChat}>Clear chat</button>
        )}
      </div>

      <div className="messages-area" style={{ flex: 1 }}>
        {messages.length === 0 && !loading && (
          <div className="empty-state">
            <div className="empty-icon">
              <Icon.AI />
            </div>
            <div className="empty-title">DevAI is ready</div>
            <div className="empty-subtitle">Ask me to explain code, generate functions, or debug your logic.</div>
            <div className="suggestions">
              {SUGGESTIONS.map(s => (
                <button key={s} className="suggestion-chip" onClick={() => send(s)}>{s}</button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) => <MessageBubble key={i} msg={m} />)}

        {loading && streaming && (
          <div className="msg">
            <div className="msg-avatar ai">AI</div>
            <div className="msg-body">
              <div className="msg-role">DevAI</div>
              {renderContent(streaming).map((p, i) =>
                p.type === "code" ? <CodeBlock key={i} lang={p.lang} content={p.content} /> :
                <div key={i} className={`msg-text${i === renderContent(streaming).length - 1 ? " typing-cursor" : ""}`}>{p.content}</div>
              )}
            </div>
          </div>
        )}

        {loading && !streaming && (
          <div className="msg">
            <div className="msg-avatar ai">AI</div>
            <div className="msg-body">
              <div className="msg-role">DevAI</div>
              <div className="loading-dots"><span/><span/><span/></div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="ai-input-area">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Ask a coding question... (Enter to send, Shift+Enter for newline)"
          rows={3}
        />
        <div className="ai-input-footer">
          <span className="hint-text">⌘ + Enter or just Enter to send</span>
          <button className="send-btn" onClick={() => send()} disabled={!input.trim() || loading}>
            <Icon.Send /> Send
          </button>
        </div>
      </div>
    </div>
  );
}

// ── SNIPPETS ──
const LANG_OPTIONS = ["javascript", "python", "cpp", "react", "css", "html", "sql", "bash", "typescript", "other"];

function SnippetModal({ onSave, onClose }) {
  const [title, setTitle] = useState("");
  const [lang, setLang] = useState("javascript");
  const [code, setCode] = useState("");

  const save = () => {
    if (!title.trim() || !code.trim()) return;
    onSave({ id: Date.now(), title: title.trim(), lang, code: code.trim(), created: new Date().toLocaleDateString() });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-title">New Snippet</div>
        <div className="field">
          <label>Title</label>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. React useDebounce hook" autoFocus />
        </div>
        <div className="field">
          <label>Language</label>
          <select value={lang} onChange={e => setLang(e.target.value)}>
            {LANG_OPTIONS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div className="field">
          <label>Code</label>
          <textarea value={code} onChange={e => setCode(e.target.value)} placeholder="Paste your code here..." style={{ fontFamily: "var(--mono)", minHeight: 160 }} />
        </div>
        <div className="modal-actions">
          <button className="ghost-btn" onClick={onClose}>Cancel</button>
          <button className="primary-btn" onClick={save} disabled={!title.trim() || !code.trim()}>Save snippet</button>
        </div>
      </div>
    </div>
  );
}

function SnippetCard({ snippet, onDelete, showToast }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(snippet.code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    showToast("Code copied!");
  };

  return (
    <div className="snippet-card">
      <div className="snippet-header">
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="snippet-title">{snippet.title}</span>
          <span className="snippet-lang-badge">{snippet.lang}</span>
        </div>
      </div>
      <pre className="snippet-code">{snippet.code}</pre>
      <div className="snippet-footer">
        <span className="snippet-date">{snippet.created}</span>
        <div style={{ display: "flex", gap: 6 }}>
          <button className={`copy-btn${copied ? " copied" : ""}`} onClick={copy}>
            {copied ? "✓ copied" : "copy"}
          </button>
          <button className="danger-btn" onClick={() => onDelete(snippet.id)}>delete</button>
        </div>
      </div>
    </div>
  );
}

const DEFAULT_SNIPPETS = [
  { id: 1, title: "useDebounce Hook", lang: "react", code: `function useDebounce(value, delay) {\n  const [debouncedValue, setDebouncedValue] = useState(value);\n  useEffect(() => {\n    const handler = setTimeout(() => setDebouncedValue(value), delay);\n    return () => clearTimeout(handler);\n  }, [value, delay]);\n  return debouncedValue;\n}`, created: "4/10/2026" },
  { id: 2, title: "Fetch with async/await", lang: "javascript", code: `async function fetchData(url) {\n  try {\n    const res = await fetch(url);\n    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n    return await res.json();\n  } catch (err) {\n    console.error('Fetch error:', err);\n    throw err;\n  }\n}`, created: "4/12/2026" },
  { id: 3, title: "Binary Search", lang: "python", code: `def binary_search(arr, target):\n    left, right = 0, len(arr) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            left = mid + 1\n        else:\n            right = mid - 1\n    return -1`, created: "4/14/2026" },
];

function Snippets({ showToast }) {
  const [snippets, setSnippets] = useState(() => LS.get("snippets", DEFAULT_SNIPPETS));
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => { LS.set("snippets", snippets); }, [snippets]);

  const addSnippet = (s) => { setSnippets(prev => [s, ...prev]); showToast("Snippet saved!"); };
  const deleteSnippet = (id) => { setSnippets(prev => prev.filter(s => s.id !== id)); showToast("Snippet deleted"); };

  const langs = ["all", ...new Set(snippets.map(s => s.lang))];
  const filtered = filter === "all" ? snippets : snippets.filter(s => s.lang === filter);

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Snippet Manager</div>
          <div className="page-subtitle">{snippets.length} snippet{snippets.length !== 1 ? "s" : ""} saved</div>
        </div>
        <button className="action-btn" onClick={() => setShowModal(true)}>
          <Icon.Plus /> New Snippet
        </button>
      </div>

      {snippets.length > 1 && (
        <div className="filter-row">
          {langs.map(l => (
            <button key={l} className={`filter-chip${filter === l ? " active" : ""}`} onClick={() => setFilter(l)}>{l}</button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="empty-state" style={{ paddingTop: 80 }}>
          <div className="empty-icon"><Icon.Snippets /></div>
          <div className="empty-title">No snippets yet</div>
          <div className="empty-subtitle">Save useful code snippets to reuse across your projects.</div>
        </div>
      ) : (
        <div className="snippets-grid">
          {filtered.map(s => <SnippetCard key={s.id} snippet={s} onDelete={deleteSnippet} showToast={showToast} />)}
        </div>
      )}

      {showModal && <SnippetModal onSave={addSnippet} onClose={() => setShowModal(false)} />}
    </div>
  );
}

// ── LEARNING TRACKER ──
const CATEGORIES = ["web", "dsa", "ai", "system", "tools"];
const CAT_LABELS = { web: "Web Dev", dsa: "DSA", ai: "AI/ML", system: "Systems", tools: "Tools" };

const DEFAULT_TOPICS = [
  { id: 1, name: "React Hooks (useState, useEffect)", category: "web", done: true, added: "4/5/2026" },
  { id: 2, name: "Context API & useReducer", category: "web", done: true, added: "4/7/2026" },
  { id: 3, name: "Binary Trees & Graph Traversal", category: "dsa", done: false, added: "4/10/2026" },
  { id: 4, name: "Dynamic Programming basics", category: "dsa", done: false, added: "4/10/2026" },
  { id: 5, name: "Neural Networks fundamentals", category: "ai", done: true, added: "4/12/2026" },
  { id: 6, name: "Git branching strategies", category: "tools", done: true, added: "4/14/2026" },
  { id: 7, name: "Operating System concepts", category: "system", done: false, added: "4/16/2026" },
];

function TopicModal({ onSave, onClose }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("web");
  const save = () => {
    if (!name.trim()) return;
    onSave({ id: Date.now(), name: name.trim(), category, done: false, added: new Date().toLocaleDateString() });
    onClose();
  };
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-title">Add Learning Topic</div>
        <div className="field">
          <label>Topic name</label>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Dynamic Programming" autoFocus />
        </div>
        <div className="field">
          <label>Category</label>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            {CATEGORIES.map(c => <option key={c} value={c}>{CAT_LABELS[c]}</option>)}
          </select>
        </div>
        <div className="modal-actions">
          <button className="ghost-btn" onClick={onClose}>Cancel</button>
          <button className="primary-btn" onClick={save} disabled={!name.trim()}>Add topic</button>
        </div>
      </div>
    </div>
  );
}

function LearningTracker({ showToast }) {
  const [topics, setTopics] = useState(() => LS.get("topics", DEFAULT_TOPICS));
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState("all");

  useEffect(() => { LS.set("topics", topics); }, [topics]);

  const addTopic = (t) => { setTopics(prev => [t, ...prev]); showToast("Topic added!"); };
  const toggleTopic = (id) => {
    setTopics(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };
  const deleteTopic = (id) => { setTopics(prev => prev.filter(t => t.id !== id)); showToast("Topic removed"); };

  const total = topics.length;
  const done = topics.filter(t => t.done).length;
  const pending = total - done;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const catFilters = ["all", "pending", "done", ...CATEGORIES];
  const filtered = topics.filter(t => {
    if (filter === "all") return true;
    if (filter === "pending") return !t.done;
    if (filter === "done") return t.done;
    return t.category === filter;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <div className="page-title">Learning Tracker</div>
          <div className="page-subtitle">Track your dev learning journey</div>
        </div>
        <button className="action-btn" onClick={() => setShowModal(true)}>
          <Icon.Plus /> Add Topic
        </button>
      </div>

      <div className="stats-row">
        <div className="stat-card blue">
          <div className="stat-label">Total Topics</div>
          <div className="stat-value">{total}</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Completed</div>
          <div className="stat-value">{done}</div>
          <div className="progress-bar-outer">
            <div className="progress-bar-inner" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <div className="stat-card amber">
          <div className="stat-label">Pending</div>
          <div className="stat-value">{pending}</div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div style={{ fontSize: 12, color: "var(--text3)" }}>
          {pct}% complete — {done} of {total} topics learned
        </div>
      </div>

      <div className="filter-row">
        {catFilters.map(f => (
          <button key={f} className={`filter-chip${filter === f ? " active" : ""}`} onClick={() => setFilter(f)}>
            {f === "all" ? "All" : f === "pending" ? "Pending" : f === "done" ? "Done" : CAT_LABELS[f] || f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state" style={{ paddingTop: 60 }}>
          <div className="empty-icon"><Icon.Tracker /></div>
          <div className="empty-title">No topics here</div>
          <div className="empty-subtitle">Add learning topics to track your progress.</div>
        </div>
      ) : (
        <div className="topics-list">
          {filtered.map(t => (
            <div key={t.id} className="topic-row">
              <button className={`check-btn${t.done ? " done" : ""}`} onClick={() => toggleTopic(t.id)}>
                {t.done && <Icon.Check />}
              </button>
              <div className="topic-info">
                <div className={`topic-name${t.done ? " done" : ""}`}>{t.name}</div>
                <div className="topic-meta">
                  <span className={`category-pill cat-${t.category}`}>{CAT_LABELS[t.category]}</span>
                  <span>Added {t.added}</span>
                </div>
              </div>
              <button className="danger-btn" onClick={() => deleteTopic(t.id)} style={{ padding: "5px 10px" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ width: 14, height: 14 }}>
                  <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {showModal && <TopicModal onSave={addTopic} onClose={() => setShowModal(false)} />}
    </div>
  );
}

// ── SETTINGS ──
function Settings({ apiKey, setApiKey, showToast }) {
  const [draft, setDraft] = useState(apiKey);
  const [show, setShow] = useState(false);

  const save = () => {
    setApiKey(draft.trim());
    LS.set("api_key", draft.trim());
    showToast("Settings saved!");
  };

  const clearAll = () => {
    if (!confirm("Clear all saved data? This cannot be undone.")) return;
    localStorage.removeItem("snippets");
    localStorage.removeItem("topics");
    localStorage.removeItem("ai_messages");
    showToast("All data cleared");
  };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <div className="page-title">Settings</div>
        <div className="page-subtitle" style={{ marginTop: 4 }}>Configure your workspace</div>
      </div>

      <div className="info-banner">
        <Icon.Info />
        <div>
          Add your Anthropic API key to power the AI Code Helper. Get one at{" "}
          <a href="https://console.anthropic.com" style={{ color: "var(--blue)", textDecoration: "none" }}>console.anthropic.com</a>.
          Your key is stored only in your browser's localStorage — never sent to any server except Anthropic's API.
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-title">AI Configuration</div>
        <div className="settings-row">
          <div>
            <div className="settings-label">Anthropic API Key</div>
            <div className="settings-desc">Required for the AI Code Helper to work</div>
          </div>
          <input
            type={show ? "text" : "password"}
            className="settings-input"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            placeholder="sk-ant-..."
          />
        </div>
        <div className="settings-row">
          <div>
            <div className="settings-label">Show API key</div>
            <div className="settings-desc">Toggle visibility of the key above</div>
          </div>
          <button className={`toggle${show ? " on" : ""}`} onClick={() => setShow(s => !s)} />
        </div>
        <div className="settings-row">
          <div>
            <div className="settings-label">Model</div>
            <div className="settings-desc">AI model used for responses</div>
          </div>
          <input className="settings-input" value="claude-sonnet-4-20250514" readOnly style={{ color: "var(--text3)", width: 260 }} />
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-title">Data Management</div>
        <div className="settings-row">
          <div>
            <div className="settings-label">Clear all data</div>
            <div className="settings-desc">Deletes snippets, topics, and chat history</div>
          </div>
          <button className="danger-btn" onClick={clearAll}>Clear all</button>
        </div>
      </div>

      <div className="settings-section">
        <div className="settings-section-title">About</div>
        <div className="settings-row">
          <div className="settings-label">App</div>
          <span style={{ fontSize: 12, color: "var(--text3)" }}>DevWorkspace v1.0</span>
        </div>
        <div className="settings-row">
          <div className="settings-label">Stack</div>
          <span style={{ fontSize: 12, color: "var(--text3)" }}>React + Claude API + localStorage</span>
        </div>
        <div className="settings-row">
          <div className="settings-label">Built for</div>
          <span style={{ fontSize: 12, color: "var(--text3)" }}>E-Cell RGPV Developer Project</span>
        </div>
      </div>

      <button className="save-settings-btn" onClick={save}>Save changes</button>
    </div>
  );
}

// ── NAV CONFIG ──
const NAV = [
  { id: "ai", label: "AI Helper", Icon: Icon.AI },
  { id: "snippets", label: "Snippets", Icon: Icon.Snippets },
  { id: "tracker", label: "Learning", Icon: Icon.Tracker },
];

const PAGE_META = {
  ai: { title: "AI Code Helper", badge: "claude-powered" },
  snippets: { title: "Snippet Manager", badge: "local storage" },
  tracker: { title: "Learning Tracker", badge: "progress" },
  settings: { title: "Settings", badge: "config" },
};

// ── ROOT APP ──
export default function App() {
  const [page, setPage] = useState("ai");
  const [apiKey, setApiKey] = useState(() => LS.get("api_key", ""));
  const [toast, showToast] = useToast();

  return (
    <>
      <style>{STYLES}</style>
      <div className="app">
        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-logo" onClick={() => setPage("ai")}>DW</div>
          <div className="sidebar-divider" />
          {NAV.map(n => (
            <button
              key={n.id}
              className={`nav-btn${page === n.id ? " active" : ""}`}
              onClick={() => setPage(n.id)}
              title={n.label}
            >
              <n.Icon />
            </button>
          ))}
          <div className="sidebar-bottom">
            <div className="sidebar-divider" />
            <button
              className={`nav-btn${page === "settings" ? " active" : ""}`}
              onClick={() => setPage("settings")}
              title="Settings"
            >
              <Icon.Settings />
            </button>
          </div>
        </div>

        {/* Main */}
        <div className="main">
          <div className="topbar">
            <div className="topbar-dot" />
            <div className="topbar-title">{PAGE_META[page]?.title}</div>
            <div className="topbar-badge">{PAGE_META[page]?.badge}</div>
          </div>

          <div className="content">
            {page === "ai" && <AIHelper apiKey={apiKey} showToast={showToast} />}
            {page === "snippets" && <Snippets showToast={showToast} />}
            {page === "tracker" && <LearningTracker showToast={showToast} />}
            {page === "settings" && <Settings apiKey={apiKey} setApiKey={setApiKey} showToast={showToast} />}
          </div>
        </div>
      </div>

      {toast && (
        <div className={`toast ${toast.type}`}>
          <div className="toast-dot" />
          {toast.msg}
        </div>
      )}
    </>
  );
}
