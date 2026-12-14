// Optional Cloudflare Worker. A fixed, read-only demonstration status API.
// Set FRONTEND_ORIGIN to the origin of your own GitHub Pages site.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    const headers = {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','Vary':'Origin','X-Content-Type-Options':'nosniff'};
    if (origin && origin === env.FRONTEND_ORIGIN) headers['Access-Control-Allow-Origin'] = origin;
    const reply = (data,status=200)=>new Response(JSON.stringify(data),{status,headers});
    if (!['/', '/status', '/status/'].includes(url.pathname) || url.search) return reply({error:'Not found'},404);
    if (request.method !== 'GET') return reply({error:'Method not allowed'},405);
    if (origin && origin !== env.FRONTEND_ORIGIN) return reply({error:'Origin not allowed'},403);
    return reply({service:'My status API',status:'online',demo:true});
  }
};
