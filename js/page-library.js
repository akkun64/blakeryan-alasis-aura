(() => {
  window.AlasisPageRuntime.mount({
    markup: "<section id=\"view-games\" class=\"view active\"><div class=\"games-head\"><div class=\"games-title\"><h2>Books</h2><p>Browse the game library.</p></div><div class=\"games-controls\"><label class=\"games-search\" for=\"games-search-input\"><span data-icon=\"search\"></span><input id=\"games-search-input\" type=\"search\" placeholder=\"Search games\" autocomplete=\"off\" spellcheck=\"false\"></label><select id=\"games-source-select\" class=\"games-source-select\" aria-label=\"Game library\"><option value=\"all\">All libraries</option></select></div></div><div id=\"games\" class=\"lumin-games\"><div id=\"games-status\" class=\"games-status\" role=\"status\">Loading game library…</div><div id=\"games-grid\" class=\"games-grid\"></div><div id=\"games-pagination\" class=\"games-pagination\"></div></div></section>",
    scripts: ["/js/lumin-books.js?v=14"],
    init: () => {
      window.LuminBooks?.init();
    }
  });
})();