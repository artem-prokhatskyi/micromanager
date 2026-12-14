import type { NextRequest } from 'next/server';

import { NextResponse } from 'next/server';

// The app has moved to the company developer platform. Every page of this deployment now
// shows where to go instead, and the API answers 410 Gone, so nothing reads or writes the
// old database any more.
const NEW_APP_URL = 'https://micromanager.saops.io/settings';

const NOTICE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Team Sprint Monitor has moved</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 24px;
    background: radial-gradient(circle at top, #13203d 0%, #070b16 60%);
    color: #e6ebf5;
    font: 16px/1.6 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  }
  main {
    width: 100%;
    max-width: 560px;
    padding: 40px 36px;
    border: 1px solid rgba(148, 163, 184, 0.18);
    border-radius: 24px;
    background: rgba(15, 23, 42, 0.72);
  }
  .eyebrow { margin: 0 0 12px; font-size: 12px; letter-spacing: 0.3em; text-transform: uppercase; color: #94a3b8; }
  h1 { margin: 0 0 16px; font-size: 28px; line-height: 1.25; }
  p { margin: 0 0 16px; color: #cbd5e1; }
  ol { margin: 0 0 28px; padding-left: 20px; color: #cbd5e1; }
  li { margin-bottom: 8px; }
  strong { color: #f8fafc; }
  a.button {
    display: inline-block;
    padding: 12px 22px;
    border-radius: 999px;
    background: #f8fafc;
    color: #0f172a;
    font-weight: 600;
    text-decoration: none;
  }
  a.button:hover { background: #e2e8f0; }
  .url { margin: 16px 0 0; font-size: 14px; color: #94a3b8; word-break: break-all; }
</style>
</head>
<body>
<main>
  <p class="eyebrow">Team Sprint Monitor</p>
  <h1>The app has moved</h1>
  <p>Team Sprint Monitor now runs on the company developer platform. This address is no longer updated.</p>
  <ol>
    <li>Connect to the <strong>company VPN</strong>.</li>
    <li>Open the new address and sign in with your <strong>Seeking Alpha Google account</strong>.</li>
  </ol>
  <a class="button" href="${NEW_APP_URL}">Open the new Team Sprint Monitor</a>
  <p class="url">${NEW_APP_URL}</p>
</main>
</body>
</html>`;

export function middleware(request: NextRequest): NextResponse {
  if (request.nextUrl.pathname.startsWith('/api/')) {
    return NextResponse.json(
      { error: `Team Sprint Monitor has moved to ${NEW_APP_URL} (company VPN required).` },
      { status: 410 },
    );
  }

  return new NextResponse(NOTICE_HTML, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store',
      'Content-Type': 'text/html; charset=utf-8',
    },
  });
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
