(() => {
  window.AlasisPageRuntime.mount({
    markup: "<section id=\"view-vms\" class=\"view active\"><div class=\"view-head\"><h2>VMs</h2><span class=\"vm-account-status\" id=\"vm-account-status\">Checking PortalNetwork account</span></div><div id=\"vm-lab\"></div></section>",
    scripts: ["https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2", "/js/account.js?v=2", "/js/virtual-labs.js?v=5"],
    init: () => {
      var _0xf31bbc = {
        alasis: "navigate",
        view: "account"
      };
      if (window.PortalAccount) {
        window.PortalAccount.signIn = () => parent.postMessage(_0xf31bbc, "*");
      }
      window.AlasisVMs?.init?.();
    }
  });
})();