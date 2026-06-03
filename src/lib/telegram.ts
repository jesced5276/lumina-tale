export async function sendTelegramMessage(text: string): Promise<boolean> {
  const token = import.meta.env.TELEGRAM_BOT_TOKEN;
  const chatId = import.meta.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) return false;

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    }),
  });

  if (!res.ok) return false;
  const data = await res.json();
  return data.ok === true;
}

export function formatLeadMessage(data: {
  name: string;
  contact: string;
  package: string;
  message: string;
}): string {
  return [
    '🎬 <b>Новая заявка Lumina Tale</b>',
    '',
    `<b>Имя:</b> ${escapeHtml(data.name)}`,
    `<b>Контакт:</b> ${escapeHtml(data.contact)}`,
    `<b>Тариф:</b> ${escapeHtml(data.package || '—')}`,
    '',
    `<b>Задача:</b>`,
    escapeHtml(data.message),
  ].join('\n');
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
