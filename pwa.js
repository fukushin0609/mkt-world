(() => {
  let promptEvent;
  const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const hide = () => document.getElementById('pwa-install-banner')?.classList.add('hidden');
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault(); promptEvent = event;
    if (!installed()) document.getElementById('pwa-install-banner')?.classList.remove('hidden');
  });
  window.addEventListener('appinstalled', () => { promptEvent = undefined; hide(); });
  window.installMktApp = async () => {
    if (installed()) { alert('MKT WORLD は既にインストールされています。'); return; }
    if (promptEvent) {
      const event = promptEvent; promptEvent = undefined;
      try { await event.prompt(); await event.userChoice; } catch (err) { console.warn(err); }
      hide(); return;
    }
    alert('Android Chrome：右上の︙ →「ホーム画面に追加」→「インストール」（または「アプリをインストール」）。\niPhone Safari：共有 →「ホーム画面に追加」。\nGitHub Pagesの公開URLを開いて操作してください。');
  };
  if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('./sw.js', {scope:'./'}).catch(err => console.warn('PWA registration:',err));
  const mapScript = document.querySelector('script[src*="leaflet.js"]');
  const ready = () => { try { if (typeof currentTab !== 'undefined' && currentTab === 'move') WalkTracker.initMap(); } catch(e) { console.warn(e); } };
  mapScript?.addEventListener('load', ready);
  mapScript?.addEventListener('error', () => { const msg = document.getElementById('map-unavailable'); if(msg) msg.textContent = '地図を取得できません。GPS計測は利用可能です。オンラインで再読み込みしてください。'; });
  if (typeof L !== 'undefined') ready();
  document.addEventListener('DOMContentLoaded', ready);
})();
