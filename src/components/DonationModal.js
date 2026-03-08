// ============================================================
// DonationModal.js — Donation modal with coordinate info
// ============================================================
import { t } from '../utils/i18n.js';
import { formatRupiah } from '../utils/mapHelpers.js';

let modalEl = null;

export function showDonationModal(nagariProps) {
  if (!nagariProps) return;

  const progress = Math.round((nagariProps.dana_terkumpul / nagariProps.target_dana) * 100);

  const html = `
    <div class="modal-overlay active" id="donation-modal">
      <div class="modal-content">
        <div class="modal-header">
          <h3>💰 ${t('modal.donate.title')} ${nagariProps.nama}</h3>
          <button class="modal-close" id="close-donation-modal">✕</button>
        </div>

        <div style="margin-bottom: 16px;">
          <div class="tag tag-${nagariProps.tingkat_risiko}" style="margin-bottom: 8px;">
            ${t(`risk.${nagariProps.tingkat_risiko}`)} — ${nagariProps.kabupaten}
          </div>
          <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 6px;">
            <span style="color: var(--text-muted);">${t('bantuan.collected_short')}: ${formatRupiah(nagariProps.dana_terkumpul)}</span>
            <span style="color: var(--text-muted);">${t('bantuan.target')}: ${formatRupiah(nagariProps.target_dana)}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${progress}%"></div>
          </div>
        </div>

        <div style="background: var(--bg-input); border-radius: var(--radius-sm); padding: 12px; margin-bottom: 16px; border: 1px solid var(--border-subtle);">
          <div style="font-size: 0.75rem; color: var(--text-muted); margin-bottom: 4px;">📍 ${t('modal.donate.coordinate')}</div>
          <div style="font-size: 0.85rem; font-weight: 600; color: var(--accent-primary); font-family: monospace;">
            ${nagariProps.koordinat || `${nagariProps.nama}, Sumatera Barat`}
          </div>
        </div>

        <div class="donation-breakdown">
          <div class="donation-item">
            <div class="label">${t('bantuan.shelter')}</div>
            <div class="value">${nagariProps.kebutuhan?.shelter || 0}%</div>
          </div>
          <div class="donation-item">
            <div class="label">${t('bantuan.pangan')}</div>
            <div class="value">${nagariProps.kebutuhan?.pangan || 0}%</div>
          </div>
          <div class="donation-item">
            <div class="label">${t('bantuan.medis')}</div>
            <div class="value">${nagariProps.kebutuhan?.medis || 0}%</div>
          </div>
          <div class="donation-item">
            <div class="label">${t('bantuan.infrastruktur')}</div>
            <div class="value">${nagariProps.kebutuhan?.infrastruktur || 0}%</div>
          </div>
        </div>

        <div style="margin-bottom: 16px;">
          <label class="form-label">${t('modal.donate.name')}</label>
          <input type="text" class="form-input" placeholder="Nama Anda" />
        </div>

        <div style="margin-bottom: 20px;">
          <label class="form-label">${t('modal.donate.amount')}</label>
          <input type="text" class="form-input" placeholder="100,000" id="donation-amount" />
        </div>

        <button class="btn btn-primary" style="width: 100%; justify-content: center;" id="submit-donation-btn">
          💰 ${t('modal.donate.submit')}
        </button>
      </div>
    </div>
  `;

  // Remove existing modal
  closeDonationModal();

  const div = document.createElement('div');
  div.innerHTML = html;
  document.body.appendChild(div.firstElementChild);
  modalEl = document.getElementById('donation-modal');

  // Close handlers
  document.getElementById('close-donation-modal')?.addEventListener('click', closeDonationModal);
  modalEl?.addEventListener('click', (e) => {
    if (e.target === modalEl) closeDonationModal();
  });

  // Submit handler
  document.getElementById('submit-donation-btn')?.addEventListener('click', () => {
    const content = modalEl.querySelector('.modal-content');
    if (content) {
      content.innerHTML = `
        <div style="text-align: center; padding: 40px 20px;">
          <div style="font-size: 3rem; margin-bottom: 16px;">✅</div>
          <h3 style="margin-bottom: 12px;">${t('modal.donate.thanks')}</h3>
          <button class="btn btn-secondary" onclick="document.getElementById('donation-modal')?.remove()" style="margin-top: 16px;">
            ${t('general.close')}
          </button>
        </div>
      `;
    }
  });
}

export function closeDonationModal() {
  const existing = document.getElementById('donation-modal');
  if (existing) existing.remove();
  modalEl = null;
}
