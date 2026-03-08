// ============================================================
// StatsCard.js — Reusable statistics card
// ============================================================

export function renderStatsCard({ icon, label, value, trend, trendDirection, colorClass }) {
    const trendHtml = trend
        ? `<div class="stats-trend ${trendDirection || ''}">${trendDirection === 'up' ? '↑' : '↓'} ${trend}</div>`
        : '';

    return `
    <div class="stats-card">
      <div class="icon-box ${colorClass || 'teal'}">${icon}</div>
      <div class="stats-info">
        <div class="stats-label">${label}</div>
        <div class="stats-value">${value}</div>
        ${trendHtml}
      </div>
    </div>
  `;
}
