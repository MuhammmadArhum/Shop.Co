// Decodes the JWT payload without any extra dependency.
function decodeToken(token) {
  try {
    const payload = token.split('.')[1];
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
        .join('')
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

// ASP.NET's JwtSecurityTokenHandler maps ClaimTypes.* to these short JWT
// claim names by default (nameid, unique_name, email, role).
export function getCurrentUser() {
  const token = localStorage.getItem('accessToken');
  if (!token) return null;

  const payload = decodeToken(token);
  if (!payload) return null;

  const id = payload.nameid ?? payload.sub;
  const username = payload.unique_name ?? payload.name;
  const role = payload.role ?? 'User';

  if (!id) return null;

  return { id: parseInt(id, 10), username, role, isAdmin: role === 'admin' };
}