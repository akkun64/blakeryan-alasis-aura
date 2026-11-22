(() => {
  window.AlasisPageRuntime.mount({
    markup: "<section id=\"view-settings\" class=\"view active\"><div class=\"view-head\"><h2>Settings</h2></div><div id=\"settings-root\"></div></section>",
    scripts: ["/js/settings.js?v=16", "/js/settings-page.js?v=19"],
    init: () => {
      window.AlasisSettingsPage?.init();
    }
  });
})();