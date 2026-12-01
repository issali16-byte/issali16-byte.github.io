/* IBY ERP — Google Etiket Yöneticisi (GTM-KV4JWR9C) + çerez onayı (Google Consent Mode v2).
   Her sayfanın <head>'inde EN ÜSTTE, async OLMADAN yüklenir: <script src="/cerez.js"></script>
   - Onay verilmeden reklam / analiz çerezi yazılmaz (varsayılan 'denied'); 'Kabul et' → izin verilir, seçim saklanır.
   - Dönüşümler için dataLayer olayları: iby_indir (indirme sayfası açıldı), iby_whatsapp (WhatsApp bağlantısı tıklandı).
     Etiket Yöneticisi'nde 'Özel Etkinlik' tetikleyicisiyle Google Ads dönüşümüne bağlanır. */
(function (w, d) {
  /* GTM-KV4JWR9C: Google Ads'in oluşturduğu Google etiketi (Etiket Yöneticisi arayüzünde görünmez; içinde AW-18607284816
     ve 'ibyerp.com/indir' sayfa yükleme dönüşümü). WhatsApp dönüşümü kodla: aşağıdaki gtag('event', 'conversion'). */
  var GTM = 'GTM-KV4JWR9C', ANAHTAR = 'iby_cerez_onayi';
  var WHATSAPP_DONUSUM = 'AW-18607284816/BWDHCNyGoMMdENDE0qhF';
  w.dataLayer = w.dataLayer || [];
  function gtag() { w.dataLayer.push(arguments); }
  w.gtag = w.gtag || gtag;

  var secim = null;
  try { secim = w.localStorage.getItem(ANAHTAR); } catch (e) { /* gizli pencere vb. */ }
  var izin = function (v) {
    return { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v };
  };
  var varsayilan = izin('denied');
  varsayilan.wait_for_update = 500;
  gtag('consent', 'default', varsayilan);
  if (secim === 'kabul') gtag('consent', 'update', izin('granted'));

  /* Google Etiket Yöneticisi — resmi yükleyici */
  w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var f = d.getElementsByTagName('script')[0], j = d.createElement('script');
  j.async = true;
  j.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
  f.parentNode.insertBefore(j, f);

  /* Dönüşüm olayları */
  if (/^\/indir\/?/.test(w.location.pathname)) w.dataLayer.push({ event: 'iby_indir' });
  d.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    if (/wa\.me\//.test(a.href)) {
      w.dataLayer.push({ event: 'iby_whatsapp' });
      /* Google Ads 'WhatsApp iletişim' dönüşümü (Kişi) — sayfa WhatsApp'a geçerken de gitsin diye beacon */
      gtag('event', 'conversion', { send_to: WHATSAPP_DONUSUM, transport_type: 'beacon' });
    }
    else if (/\/indir\/?$/.test(a.getAttribute('href') || '')) w.dataLayer.push({ event: 'iby_indir_tikla' });
  }, true);

  /* Çerez bandı (seçim yapılmamışsa) */
  function sec(v) {
    try { w.localStorage.setItem(ANAHTAR, v); } catch (e) { /* yoksay */ }
    gtag('consent', 'update', izin(v === 'kabul' ? 'granted' : 'denied'));
    var b = d.getElementById('iby-cerez'); if (b) b.parentNode.removeChild(b);
  }
  w.ibyCerezSecimi = function () {                       /* 'Çerez tercihleri' bağlantısı bandı yeniden açar */
    try { w.localStorage.removeItem(ANAHTAR); } catch (e) { /* yoksay */ }
    bant();
  };
  function bant() {
    if (d.getElementById('iby-cerez')) return;
    var b = d.createElement('div');
    b.id = 'iby-cerez';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Çerez tercihi');
    b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:760px;margin:0 auto;' +
      'background:#16263a;color:#fff;border-radius:12px;padding:14px 16px;box-shadow:0 8px 30px rgba(0,0,0,.35);' +
      'font:14px/1.5 "Segoe UI",system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center';
    b.innerHTML = '<span style="flex:1 1 320px">Reklamlarımızın işe yarayıp yaramadığını ölçmek için Google çerezlerini ' +
      'kullanmak istiyoruz. Reddederseniz site aynen çalışır. <a href="/cerez.html" style="color:#9fd3ff">Ayrıntı</a></span>' +
      '<span style="display:flex;gap:8px"><button type="button" data-v="red" style="padding:8px 14px;border-radius:8px;' +
      'border:1px solid #9fb6cf;background:transparent;color:#fff;cursor:pointer;font:inherit">Reddet</button>' +
      '<button type="button" data-v="kabul" style="padding:8px 14px;border-radius:8px;border:0;background:#1A9E55;' +
      'color:#fff;cursor:pointer;font:inherit;font-weight:600">Kabul et</button></span>';
    b.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-v');
      if (v) sec(v);
    });
    d.body.appendChild(b);
  }
  if (secim !== 'kabul' && secim !== 'red') {
    if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', bant); else bant();
  }
})(window, document);
