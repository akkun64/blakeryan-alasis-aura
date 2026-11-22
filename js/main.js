(async () => {
  window.NebulaSettings.applyAll();
  window.NebulaUI.init();
  window.NebulaIcons?.render();
  const _0x48f92b = window.NebulaSettings.get("engine");
  try {
    await window.NebulaEngine.ensure(_0x48f92b);
  } catch (_0x45bb37) {
    console.warn("Engine initialization failed:", _0x45bb37);
  }
})();