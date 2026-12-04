import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MESSAGES, SUPPORTED_LANGUAGES, resolveLocale, t } from '../extension/i18n.js';

const placeholders = value => [...value.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort();

test('resolveLocale handles auto browser languages and explicit overrides', () => {
  assert.deepEqual(SUPPORTED_LANGUAGES, ['auto', 'en', 'zh-CN']);
  assert.equal(resolveLocale('auto', 'zh-CN'), 'zh-CN');
  assert.equal(resolveLocale('auto', 'zh-TW'), 'zh-CN');
  assert.equal(resolveLocale('auto', 'en-US'), 'en');
  assert.equal(resolveLocale('auto', 'fr-FR'), 'en');
  assert.equal(resolveLocale('en', 'zh-CN'), 'en');
  assert.equal(resolveLocale('zh-CN', 'en-US'), 'zh-CN');
});

test('en and zh-CN dictionaries have identical keys and placeholder tokens', () => {
  const enKeys = Object.keys(MESSAGES.en).sort();
  const zhKeys = Object.keys(MESSAGES['zh-CN']).sort();
  assert.deepEqual(enKeys, zhKeys);
  for (const key of enKeys) {
    assert.ok(MESSAGES.en[key].trim().length > 0, `Empty en message: ${key}`);
    assert.ok(MESSAGES['zh-CN'][key].trim().length > 0, `Empty zh-CN message: ${key}`);
    assert.deepEqual(placeholders(MESSAGES.en[key]), placeholders(MESSAGES['zh-CN'][key]), `Placeholder mismatch: ${key}`);
  }
  assert.equal(t('shortcutCountMany', { count: 12 }, 'en'), '12 shortcuts');
  assert.equal(t('shortcutCountMany', { count: 12 }, 'zh-CN'), '12 个快捷方式');
});

test('every data-i18n attribute in newtab.html maps to a defined translation key', () => {
  const html = readFileSync(new URL('../extension/newtab.html', import.meta.url), 'utf8');
  const keys = [...html.matchAll(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g)].map(m => m[1]);
  assert.ok(keys.length > 0);
  for (const key of keys) {
    assert.ok(key in MESSAGES.en, `Missing en key for HTML attribute: ${key}`);
    assert.ok(key in MESSAGES['zh-CN'], `Missing zh-CN key for HTML attribute: ${key}`);
  }
});

test('Chrome _locales and manifest localization keys are configured properly', () => {
  const manifest = JSON.parse(readFileSync(new URL('../extension/manifest.json', import.meta.url), 'utf8'));
  const en = JSON.parse(readFileSync(new URL('../extension/_locales/en/messages.json', import.meta.url), 'utf8'));
  const zh = JSON.parse(readFileSync(new URL('../extension/_locales/zh_CN/messages.json', import.meta.url), 'utf8'));
  assert.equal(manifest.default_locale, 'en');
  assert.equal(manifest.name, '__MSG_extName__');
  assert.equal(manifest.description, '__MSG_extDescription__');
  assert.ok(en.extName?.message && en.extDescription?.message);
  assert.ok(zh.extName?.message && zh.extDescription?.message);
});
