import { META_KEY } from './sync-model.js';
import { getLocale, t } from './i18n.js';

export async function syncRequest(action, data = {}) {
  const response = await chrome.runtime.sendMessage({ moreSlotsSync: true, action, ...data });
  if (!response?.ok) throw new Error(response?.error || t('errSyncWorkerUnavailable'));
  return response;
}

export function installSyncUI({ extensionMode, onResult, notify }) {
  const $ = id => document.getElementById(id);
  let current = null;
  let busy = false;
  function statusText(status) {
    if (status.detailCode) return t(status.detailCode, status.detailArg ? { error: status.detailArg } : null);
    return status.detail;
  }
  function paint(status) {
    current = status;
    $('sync-status').textContent = statusText(status);
    $('sync-status').classList.toggle('error', status.phase === 'error');
    $('sync-toggle').textContent = t(status.enabled ? 'syncDisable' : 'syncEnable');
    $('sync-toggle').disabled = busy || !extensionMode;
    $('sync-now').disabled = busy || !status.enabled;
    $('sync-backup').hidden = !status.hasBackup;
    $('sync-usage').textContent = status.enabled ? t(status.pending ? 'syncUsagePending' : 'syncUsage', { kb: (status.usedBytes / 1024).toFixed(1) }) : '';
    $('sync-time').textContent = status.lastSubmitted ? t('syncLastSubmitted', { time: new Date(status.lastSubmitted).toLocaleString(getLocale()) }) : '';
  }
  async function refresh() {
    if (!extensionMode) { paint({ detailCode: 'syncLoadRequired', detail: t('syncLoadRequired'), enabled: false, hasBackup: false }); return; }
    try { const result = await syncRequest('status'); paint(result.status); }
    catch (error) { $('sync-status').textContent = error.message; }
  }
  async function act(action, data) {
    if (busy) return;
    busy = true;
    if (current) paint(current);
    try {
      const result = await syncRequest(action, data);
      paint(result.status);
      if (result.needsChoice) {
        $('sync-choice-count').textContent = t('syncChoicePrompt', { localCount: result.localCount, remoteCount: result.remoteCount });
        $('sync-choice-dialog').showModal();
      } else {
        $('sync-choice-dialog').close();
        onResult(result);
        notify(result.status.phase === 'error' ? statusText(result.status) : action === 'disable' ? t('toastSyncDisabled') : t('toastSyncChecked'));
      }
    } catch (error) { paint({ ...(current ?? {}), phase: 'error', detailCode: null, detail: error.message }); notify(error.message); }
    finally { busy = false; if (current) paint(current); }
  }
  $('sync-toggle').addEventListener('click', () => act(current?.enabled ? 'disable' : 'enable'));
  $('sync-now').addEventListener('click', () => act('sync'));
  document.querySelectorAll('[data-sync-choice]').forEach(button => button.addEventListener('click', () => act('enable', { choice: button.dataset.syncChoice })));
  $('sync-backup').addEventListener('click', async () => {
    try {
      const { backup } = await syncRequest('backup');
      if (!backup) return notify(t('toastNoPreSyncBackup'));
      const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' }));
      const link = document.createElement('a'); link.href = url; link.download = 'more-slots-before-sync.json'; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch (error) { notify(error.message); }
  });
  $('open-chrome-sync').addEventListener('click', () => {
    if (extensionMode) chrome.tabs.create({ url: 'chrome://settings/syncSetup' }).catch(error => notify(error.message));
  });
  if (extensionMode) chrome.storage.onChanged.addListener((changes, area) => { if (area === 'local' && changes[META_KEY]) refresh(); });
  refresh();
  return { refresh };
}
