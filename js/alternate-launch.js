(() => {
  function _0x4828f5(_0x22d7a0, _0x5b7667) {
    const _0x254091 = String(_0x5b7667).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
    const _0x274ed5 = "<base href=\"" + _0x254091 + "\">";
    if (/<base\b/i.test(_0x22d7a0)) {
      return _0x22d7a0.replace(/<base\b[^>]*>/i, _0x274ed5);
    }
    return _0x22d7a0.replace(/<head\b[^>]*>/i, _0x39549f => _0x39549f + _0x274ed5);
  }
  function _0x2f1030(_0x16c1f8, _0x165bf7 = "about") {
    const _0x493a78 = window.open("about:blank", "_blank");
    if (!_0x493a78) {
      window.NebulaUI?.toast("Popup blocked. Allow popups for Alasis.");
      return null;
    }
    try {
      const _0x3fe37a = window.AlasisRuntime?.baseURL || new URL("/", window.location.href).href;
      let _0x5763a9 = {};
      try {
        _0x5763a9 = JSON.parse(window.localStorage.getItem("nebula-settings") || "{}");
      } catch {}
      const _0x36a89c = JSON.stringify(_0x5763a9).replace(/</g, "\\u003c");
      let _0x4bada3 = _0x4828f5(document.documentElement.outerHTML, _0x3fe37a);
      _0x4bada3 = _0x4bada3.replace("</head>", "<script>window.__ALASIS_SETTINGS_SNAPSHOT__=" + _0x36a89c + "</script></head>");
      if (_0x165bf7 === "blob") {
        const _0x30bb86 = URL.createObjectURL(new Blob([_0x4bada3], {
          type: "text/html;charset=utf-8"
        }));
        _0x493a78.location.replace(_0x30bb86);
        window.setTimeout(() => URL.revokeObjectURL(_0x30bb86), 60000);
      } else {
        _0x493a78.document.open();
        _0x493a78.document.write("<!doctype html>" + _0x4bada3);
        _0x493a78.document.close();
      }
      return _0x493a78;
    } catch (_0x471e75) {
      console.error("[alternate-launch] failed:", _0x471e75);
      try {
        _0x493a78.document.open();
        const _0x18c0d4 = {
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          "\"": "&quot;"
        };
        _0x493a78.document.write("<!doctype html><html><head><meta charset=\"utf-8\"><title>Alasis launch error</title><style>body{margin:0;padding:32px;background:#080b16;color:#e8ecf8;font:14px system-ui}pre{white-space:pre-wrap;background:#11182a;padding:16px;border-radius:10px}</style></head><body><h2>Alasis could not start</h2><pre>" + String(_0x471e75?.message || _0x471e75).replace(/[&<>"]/g, _0x4cbb81 => _0x18c0d4[_0x4cbb81]) + "</pre></body></html>");
        _0x493a78.document.close();
      } catch {}
      window.NebulaUI?.toast("Couldn't load Alasis. The alternate window shows the error.");
      return null;
    }
  }
  const _0x33938b = {
    open: _0x2f1030
  };
  window.AlasisAlternateLaunch = _0x33938b;
})();