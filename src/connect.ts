// Parsing for the one-click "Connect VS Code" link of a GarudieTime server:
//   vscode://<publisher>.garudietime/connect?url=<api url>&key=<api key>
// Anyone can craft such a link, so it is only ever a proposal that the person
// has to confirm.

export interface Connection {
  apiUrl: string;
  apiKey: string;
  host: string;
}

const API_KEY = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]'];
export const API_PATH = '/api/hackatime/v1';

// Accepts a server address or its full API URL and returns the API URL.
// Plain http is only allowed for a server on this computer.
export function apiUrlFrom(value: string): string | undefined {
  let url: URL;
  try {
    url = new URL(value.trim());
  } catch (_) {
    return undefined;
  }
  const local = LOCAL_HOSTS.includes(url.hostname);
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && local)) return undefined;
  if (url.username || url.password || url.search || url.hash) return undefined;

  const path = url.pathname.replace(/\/+$/, '');
  if (path !== '' && path !== API_PATH) return undefined;
  return url.origin + API_PATH;
}

export function parseConnectQuery(query: string): Connection | undefined {
  const params = new URLSearchParams(query);
  const apiKey = params.get('key') ?? '';
  const apiUrl = apiUrlFrom(params.get('url') ?? '');
  if (!apiUrl || !API_KEY.test(apiKey)) return undefined;
  return { apiUrl, apiKey, host: new URL(apiUrl).host };
}

export function dashboardUrlFrom(apiUrl: string): string {
  return apiUrl.replace(/\/api\/hackatime\/v1\/?$/, '');
}
