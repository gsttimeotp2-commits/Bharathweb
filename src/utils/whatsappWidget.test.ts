import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_WELCOME_MESSAGE,
  DEFAULT_WHATSAPP_NUMBER,
  buildWhatsAppChatUrl,
} from './whatsappWidget';

test('buildWhatsAppChatUrl formats clean wa.me link with encoded query', () => {
  const url = buildWhatsAppChatUrl('+91 98765 43210', 'Hello Bharathweb ₹999!');
  assert.equal(
    url,
    'https://wa.me/919876543210?text=Hello%20Bharathweb%20%E2%82%B9999!'
  );
});

test('buildWhatsAppChatUrl falls back to default Bharathweb number when empty', () => {
  const url = buildWhatsAppChatUrl('', 'Need website');
  assert.ok(url.startsWith(`https://wa.me/${DEFAULT_WHATSAPP_NUMBER}?text=`));
  assert.equal(DEFAULT_WELCOME_MESSAGE, 'Hi there! 👋 How can we help you today?');
});
