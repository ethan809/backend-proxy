'use strict';
const btn = document.querySelector('#load');
const status = document.querySelector('#status');
const output = document.querySelector('#output');
const endpoint = window.APP_CONFIG.statusEndpoint;
document.querySelector('#mode').textContent = endpoint ? 'Connected API' : 'Local demo';
async function load() {
  btn.disabled = true; status.textContent = 'Loading…';
  try {
    const url = endpoint ? new URL(endpoint) : new URL('./demo.json', location.href);
    if (endpoint && (url.protocol !== 'https:' || url.username || url.password)) throw new Error('Use an HTTPS status endpoint without credentials.');
    const res = await fetch(url, {credentials:'omit',redirect:'error',cache:'no-store',signal:AbortSignal.timeout(8000)});
    if (!res.ok) throw new Error('HTTP '+res.status);
    const data = await res.json();
    output.textContent = JSON.stringify(data,null,2);
    status.textContent = 'Loaded successfully.';
  } catch (e) { status.textContent = 'Could not load: '+e.message; output.textContent = 'No data loaded.'; }
  finally { btn.disabled = false; }
}
btn.addEventListener('click',load);
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js').catch(()=>{});
load();
