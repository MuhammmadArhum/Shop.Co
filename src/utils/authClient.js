// Central place for anything token-related: reading/decoding the JWT,
// refreshing it before it expires, and doing fetch calls that survive
// a stale/expired access token without the caller having to think about it.

function decodeJwt(token) {
    try {
        const payload = token.split('.')[1];
        return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/')));
    } catch {
        return null;
    }
}

function isExpired(token, skewSeconds = 15) {
    const payload = decodeJwt(token);
    if (!payload?.exp) return true;
    // exp is in seconds; bail out slightly early so we don't race the server clock
    return Date.now() >= (payload.exp - skewSeconds) * 1000;
}

export function getCurrentUserId() {
    const token = localStorage.getItem('accessToken');
    if (!token) return null;
    const payload = decodeJwt(token);
    if (!payload) return null;
    return (
        payload['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier'] ||
        payload.nameid ||
        payload.sub ||
        null
    );
}

export function getCurrentUserRole() {
    const token = localStorage.getItem('accessToken');
    if (!token) return null;
    const payload = decodeJwt(token);
    if (!payload) return null;
    const rawRole =
        payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] ||
        payload.role ||
        null;
    const role = rawRole ? rawRole.trim() : null;
    // Normalize casing so "admin" / "ADMIN" / "Admin" all compare the same -
    // a lowercase role in the DB was the actual cause of the admin chat
    // page being blocked, so don't let that class of bug happen again here.
    return role ? role.charAt(0).toUpperCase() + role.slice(1).toLowerCase() : null;
}


// Calls the refresh endpoint and stores the new tokens. Returns the new
// access token, or null if the refresh token is missing/invalid (caller
// should treat that as "logged out").
async function refreshAccessToken() {
    const accessToken = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');

    if (!accessToken || !refreshToken) return null;

    const response = await fetch('/api/auth/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accessToken, refreshToken })
    });

    if (!response.ok) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        return null;
    }

    const data = await response.json();
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('refreshToken', data.refreshToken);
    return data.accessToken;
}

// Returns a token that is guaranteed not to be expired yet, refreshing
// first if needed. This is what SignalR's accessTokenFactory should call.
export async function getValidAccessToken() {
    const token = localStorage.getItem('accessToken');
    if (!token) return null;
    if (!isExpired(token)) return token;
    return refreshAccessToken();
}

// fetch() wrapper that: attaches the current token, proactively refreshes
// if it's already expired, and also retries once on a 401 in case the
// token expired mid-flight (clock skew, long-open tab, etc).
export async function authFetch(url, options = {}) {
    let token = await getValidAccessToken();
    if (!token) {
        throw new Error('No authentication token found. Please log in.');
    }

    // For FormData the browser must set Content-Type itself (it adds the
    // multipart boundary), so only default to JSON for everything else.
    const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
    const withAuthHeader = (t) => ({
        ...options,
        headers: {
            ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
            ...(options.headers || {}),
            Authorization: `Bearer ${t}`
        }
    });

    let response = await fetch(url, withAuthHeader(token));

    if (response.status === 401) {
        token = await refreshAccessToken();
        if (!token) {
            throw new Error('Unauthorized: Your session may have expired.');
        }
        response = await fetch(url, withAuthHeader(token));
    }

    return response;
}