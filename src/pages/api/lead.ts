import type { APIRoute } from 'astro';
import { formatLeadMessage, sendTelegramMessage } from '../../lib/telegram';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const name = String(body.name || '').trim();
    const contact = String(body.contact || '').trim();
    const pkg = String(body.package || '').trim();
    const message = String(body.message || '').trim();

    if (!name || !contact || !message) {
      return new Response(JSON.stringify({ ok: false, error: 'validation' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const text = formatLeadMessage({ name, contact, package: pkg, message });
    const sent = await sendTelegramMessage(text);

    if (!sent) {
      return new Response(JSON.stringify({ ok: false, fallback: true }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'server' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
