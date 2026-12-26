/* 22 Studio · main.js: start-up. */
'use strict';
(async () => {
  const U = S.ui; U.build(); S.P = S.newProject(); S.resetHist();
  U.makePlaylist(); U.makeRack(); U.makeMixer(); U.makeRoll(); U.buildBrowser(); U.buildGuide();
  U.toggleBrowser(S.store.get('22s.br') !== '0' && innerWidth > 820); U.toggleGuide(S.store.get('22s.gd') !== '0' && innerWidth > 1180);
  U.restoreWins(); S.emit('load'); U.refreshTop(); U.startLoop();
  await S.init(); const last = S.store.get('22s.last'); let ok = false; if (last) { try { ok = await S.openStored(last); } catch (e) { console.error(e); } }
  if (!ok) S.setProject(S.starter('lanterns'), true); U.refreshTop(); S.initMidi();
  const skip = S.store.get('22s.skiphome') === '1'; S.store.set('22s.skiphome', ''); if (!skip) U.home();
  S.hint(T('Click a sound to hear it. Drag it onto the Channel Rack or the Playlist. Space plays.', 'Clique sur un son pour l’écouter. Glisse-le sur le Channel Rack ou la Playlist. Espace lance la lecture.'));
  document.addEventListener('visibilitychange', () => { if (document.hidden && S.dirty) S.save(); });
  /* The claude.ai page can reload itself when a new version arrives: save first. */
  if (window.claude && window.claude.hot && window.claude.hot.snapshot) { try { window.claude.hot.snapshot(() => { S.save(); return {}; }); } catch (e) { /* optional */ } }
})();
