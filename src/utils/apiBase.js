// Locally this is empty (Vite proxies /hubs to the API).
// On Vercel set VITE_API_URL to your Render URL, e.g. https://my-api.onrender.com
// (needed because Vercel cannot proxy WebSocket connections for SignalR chat).
export const HUB_URL = `${import.meta.env.VITE_API_URL ?? ''}/hubs/chat`;
