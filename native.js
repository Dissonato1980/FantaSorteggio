// Funzioni native (vibrazione, condivisione, schermo intero) attive solo nell'app degli store.
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var P = C.Plugins || {};
  document.documentElement.classList.add('native');
  try { P.StatusBar && P.StatusBar.hide(); } catch (e) {}
  window.FS_NATIVE = {
    hit: function () { try { P.Haptics && P.Haptics.impact({ style: 'HEAVY' }); } catch (e) {} },
    tick: function () { try { P.Haptics && P.Haptics.selectionChanged(); } catch (e) {} },
    share: async function (dataUrl, text) {
      var name = 'fantasorteggio-' + Date.now() + '.png';
      var r = await P.Filesystem.writeFile({ path: name, data: dataUrl.split(',')[1], directory: 'CACHE' });
      await P.Share.share({ title: 'FantaSorteggio', text: text, files: [r.uri], dialogTitle: 'Condividi il sorteggio' });
      return true;
    }
  };
})();
