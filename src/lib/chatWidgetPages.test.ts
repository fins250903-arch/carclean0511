import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { CHAT_REGION_IDS, isPassengerCarChatPath, passengerCarChatPaths } from './chatWidgetPages';

const pages = passengerCarChatPaths();

test('chat stays on Osaka, Fukuoka, and Miyagi passenger-car pages', () => {
  for (const path of [
    '/regions/osaka/',
    '/regions/osaka',
    '/regions/osaka/kuruma-nioitori/',
    '/regions/osaka/odor-removal/',
    '/regions/osaka/osaka-city/',
    '/regions/fukuoka/',
    '/regions/fukuoka/kuruma-nioitori/',
    '/regions/fukuoka/area/fukuoka-city/',
    '/regions/fukuoka/area/kitakyushu/',
    '/regions/fukuoka/area/chikugo/',
    '/regions/miyagi/',
    '/regions/miyagi/kuruma-nioitori/',
    '/regions/miyagi/kyuto-cleaning/',
  ]) {
    assert.equal(isPassengerCarChatPath(path), true, path);
    assert.equal(pages.includes(path.endsWith('/') ? path : `${path}/`), true, path);
  }
});

test('chat is absent from other prefectures and from truck or bus pages', () => {
  for (const path of [
    '/regions/gunma/kuruma-nioitori/',
    '/regions/aichi/',
    '/regions/aichi/kuruma-nioitori/',
    '/regions/chiba/kuruma-nioitori/',
    '/regions/tokyo/',
    '/regions/hyogo/kuruma-nioitori/',
    '/regions/osaka-truck/',
    '/regions/osaka-bus/',
    '/regions/fukuoka-truck/',
    '/regions/miyagi-bus/',
    '/regions/osaka/touyu-hoken/',
    '/regions/fukuoka/touyu-hoken/',
    '/regions/miyagi/touyu-hoken/',
    '/regions/osaka/bus-senmon/',
    '/regions/fukuoka/bus-senmon/',
    '/regions/miyagi/bus-senmon/',
    '/regions/osaka/osaka-city-truck/',
    '/regions/osaka/senshu-bus/',
    '/regions/fukuoka/area/fukuoka-city-truck/',
    '/aio/',
    '/blog/',
    '/reserve/',
    '/',
  ]) {
    assert.equal(isPassengerCarChatPath(path), false, path);
    assert.equal(pages.includes(path.endsWith('/') ? path : `${path}/`), false, path);
  }
});

test('redirected area aliases are not built with the chat', () => {
  assert.equal(pages.includes('/regions/fukuoka/area/chikuho/'), false);
  assert.equal(pages.includes('/regions/osaka/kitakawachi/'), false);
  assert.equal(pages.includes('/regions/osaka/ac-kusai/'), false);
  assert.equal(pages.includes('/regions/osaka/kuruma-nioi-keshi/'), false);
});

test('every listed chat page is a passenger-car URL in the three prefectures', () => {
  assert.ok(pages.length > 0);
  for (const path of pages) {
    assert.equal(isPassengerCarChatPath(path), true, path);
    assert.match(path, /^\/regions\/(osaka|fukuoka|miyagi)\//);
    assert.equal(path.includes('-truck'), false, path);
    assert.equal(path.includes('-bus'), false, path);
    assert.equal(path.endsWith('/bus-senmon/'), false, path);
    const region = path.split('/')[2];
    assert.equal((CHAT_REGION_IDS as readonly string[]).includes(region), true, path);
  }
});

test('the messenger script is not in the initial HTML, and the layout gates it', () => {
  const widget = readFileSync(new URL('../components/ChatWidget.astro', import.meta.url), 'utf8');
  const layout = readFileSync(new URL('../layouts/MainLayout.astro', import.meta.url), 'utf8');
  assert.equal(/<script\b[^>]*\bsrc=/.test(widget), false);
  assert.match(widget, /df-messenger\.js/);
  assert.equal(widget.includes('chat-compact'), false);
  assert.equal(widget.includes('すぐお答えします'), false);
  assert.match(widget, /id="chat-launcher"/);
  assert.match(layout, /isPassengerCarChatPath\(Astro\.url\.pathname\)/);
  assert.match(layout, /hideChat/);
  assert.match(layout, /showChat && <ChatWidget \/>/);
});
