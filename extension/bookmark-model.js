import { getLocale, t } from './i18n.js';

export function bookmarkLabel(node, locale = getLocale()) {
  return node.title?.trim() || (node.url ? node.url : t('untitledFolder', null, locale));
}

export function bookmarkUrl(value) {
  try {
    const url = new URL(value);
    if (['https:', 'http:', 'file:', 'chrome:'].includes(url.protocol) || (url.protocol === 'about:' && url.pathname === 'blank')) return url.href;
  } catch { /* An invalid bookmark remains visible but cannot execute. */ }
  return null;
}

export function bookmarkView(tree, locale = getLocale()) {
  const roots = tree.flatMap(root => root.children ?? []);
  const typed = roots.filter(root => root.folderType === 'bookmarks-bar');
  // Older Chrome versions have no folderType. Their first user root is the bar.
  const bars = typed.length ? typed : roots.some(root => root.folderType) ? [] : roots.filter(root => !root.unmodifiable).slice(0, 1);
  const mixed = bars.length > 1;
  const accountSuffix = t('bookmarkAccountSuffix', null, locale);
  const localSuffix = t('bookmarkLocalSuffix', null, locale);
  const rootTitles = new Map();
  for (const root of roots) {
    const duplicate = roots.some(other => other !== root && bookmarkLabel(other, locale) === bookmarkLabel(root, locale));
    rootTitles.set(root.id, `${bookmarkLabel(root, locale)}${duplicate ? root.syncing === true ? accountSuffix : root.syncing === false ? localSuffix : '' : ''}`);
  }
  const barItems = bars.flatMap(root => (root.children ?? []).map(node => ({
    node,
    label: `${bookmarkLabel(node, locale)}${mixed && bars.some(other => other !== root && (other.children ?? []).some(child => bookmarkLabel(child, locale) === bookmarkLabel(node, locale))) ? root.syncing === true ? accountSuffix : localSuffix : ''}`
  })));
  return { roots, rootTitles, barItems };
}
