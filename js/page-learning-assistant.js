(() => {
  window.AlasisPageRuntime.mount({
    markup: "<section id=\"view-ai\" class=\"view active ai-view\"></section>",
    scripts: ["/js/ai.js?v=3"],
    init: () => {
      window.AlasisAI?.init();
    }
  });
})();