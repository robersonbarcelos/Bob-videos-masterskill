// Senha da Biblioteca BOB-videos (Basic Auth no servidor da Vercel, vale para TODOS os arquivos).
// Defina na Vercel: Settings > Environment Variables > BIBLIOTECA_USUARIO e BIBLIOTECA_SENHA.
export const config = { matcher: '/(.*)' };
export default function middleware(req) {
  const user = process.env.BIBLIOTECA_USUARIO || 'bob', pass = process.env.BIBLIOTECA_SENHA;
  if (!pass) return new Response('Senha não configurada na Vercel (BIBLIOTECA_SENHA).', { status: 503 });
  const h = req.headers.get('authorization') || '';
  if (h.startsWith('Basic ')) { const [u, p] = atob(h.slice(6)).split(':'); if (u === user && p === pass) return; }
  return new Response('Acesso restrito', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Biblioteca BOB-videos", charset="UTF-8"' } });
}
