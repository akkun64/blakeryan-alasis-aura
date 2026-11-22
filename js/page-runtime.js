(() => {
  const _0x1451c7 = () => {
    try {
      return JSON.parse(localStorage.getItem("nebula-settings") || "{}");
    } catch {
      return {};
    }
  };
  const _0x9a8413 = () => {
    const _0x148424 = _0x1451c7();
    const _0x331ec9 = _0x148424.theme || "nebula";
    const _0x2ab526 = _0x148424.christmasTheme === true;
    document.documentElement.dataset.theme = _0x331ec9;
    document.documentElement.dataset.christmas = _0x2ab526 ? "on" : "off";
    if (document.body) {
      document.body.dataset.theme = _0x331ec9;
      document.body.dataset.christmas = _0x2ab526 ? "on" : "off";
    }
    if (!document.getElementById("alasis-christmas-css")) {
      const _0x54835e = document.createElement("link");
      _0x54835e.id = "alasis-christmas-css";
      _0x54835e.rel = "stylesheet";
      _0x54835e.href = "/css/christmas.css?v=1";
      document.head.appendChild(_0x54835e);
    }
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x9a8413, {
      once: true
    });
  } else {
    _0x9a8413();
  }
  addEventListener("storage", _0x399875 => {
    if (_0x399875.key === "nebula-settings") {
      _0x9a8413();
    }
  });
  const _0x2a257e = _0x1d4aad => Promise.all(_0x1d4aad.map(_0xb74d5d => new Promise((_0x2a54e0, _0x323dca) => {
    const _0x3be28a = document.createElement("script");
    _0x3be28a.src = _0xb74d5d;
    _0x3be28a.async = false;
    _0x3be28a.onload = _0x2a54e0;
    _0x3be28a.onerror = () => _0x323dca(new Error("Failed to load " + _0xb74d5d));
    (document.head || document.documentElement).appendChild(_0x3be28a);
  })));
  let _0x410033 = null;
  function _0x358bc0() {
    if (!_0x410033) {
      _0x410033 = (async () => {
        try {
          await _0x2a257e(["https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"]);
          await _0x2a257e(["/js/account.js?v=10"]);
          window.dispatchEvent(new Event("alasis-account-ready"));
          return true;
        } catch (_0x61f8b4) {
          console.warn("[Alasis account] Shared account service could not initialize:", _0x61f8b4);
          window.dispatchEvent(new Event("alasis-account-ready"));
          return false;
        }
      })();
    }
    return _0x410033;
  }
  window.AlasisPageRuntime = {
    ensureAccount: _0x358bc0,
    send(_0x5be00c, _0x1dd4ea = {}) {
      const _0x59a514 = {
        alasis: _0x5be00c,
        ..._0x1dd4ea
      };
      parent.postMessage(_0x59a514, "*");
    },
    mount: async ({
      markup: _0x8a1bb9,
      scripts = [],
      init: _0x1098b5,
      requiresAccount = false
    }) => {
      const _0x3a5be9 = document.getElementById("viewstack");
      if (!_0x3a5be9) {
        return;
      }
      _0x3a5be9.innerHTML = _0x8a1bb9;
      try {
        if (requiresAccount) {
          await _0x358bc0();
        }
        await _0x2a257e(scripts);
        window.NebulaIcons?.render(_0x3a5be9);
        if (typeof _0x1098b5 === "function") {
          _0x1098b5();
        }
      } catch (_0x30f04a) {
        console.error("[Alasis page]", _0x30f04a);
        _0x3a5be9.insertAdjacentHTML("beforeend", "<p class=\"page-load-error\">This section could not be loaded. Please reload Alasis.</p>");
      }
    }
  };
  const _0x12602f = {};
  window.AlasisMediaControls = {
    setSource(_0x25c06b) {
      if (!_0x25c06b?.key) {
        return;
      }
      _0x12602f[_0x25c06b.key] = _0x25c06b;
      const _0x25a58b = {
        key: _0x25c06b.key,
        title: _0x25c06b.title || "",
        subtitle: _0x25c06b.subtitle || "",
        artwork: _0x25c06b.artwork || "",
        playing: !!_0x25c06b.playing,
        mode: _0x25c06b.mode || "track"
      };
      window.AlasisPageRuntime.send("media-source", _0x25a58b);
    },
    clear(_0x189016) {
      if (_0x189016) {
        delete _0x12602f[_0x189016];
      }
      window.AlasisPageRuntime.send("media-clear", {
        key: _0x189016 || ""
      });
    }
  };
  addEventListener("message", _0x935613 => {
    if (_0x935613.source !== parent) {
      return;
    }
    const _0x5f0d35 = _0x935613.data || {};
    if (_0x5f0d35.alasis !== "media-action") {
      return;
    }
    const _0x4a4c08 = _0x12602f[_0x5f0d35.key];
    if (!_0x4a4c08) {
      return;
    }
    const _0x38de0f = _0x5f0d35.action === "toggle" ? _0x4a4c08.onToggle : _0x5f0d35.action === "previous" ? _0x4a4c08.onPrevious : _0x5f0d35.action === "next" ? _0x4a4c08.onNext : null;
    try {
      _0x38de0f();
    } catch (_0x4c3ce7) {
      console.warn("[Alasis media]", _0x4c3ce7);
    }
  });
  window.AlasisAlternateLaunch = {
    open(_0x5e4f31, _0xbf4f21) {
      const _0x501cca = {
        url: _0x5e4f31,
        mode: _0xbf4f21
      };
      window.AlasisPageRuntime.send("alternate-launch", _0x501cca);
    }
  };
  window.AlasisPage = {
    open(_0x5795ab, _0x4de255) {
      const _0x245956 = {
        url: _0x5795ab,
        engine: _0x4de255
      };
      window.AlasisPageRuntime.send("open", _0x245956);
    },
    setEngine(_0x59ca8f) {
      const _0x35bdb1 = {
        engine: _0x59ca8f
      };
      window.AlasisPageRuntime.send("engine", _0x35bdb1);
    }
  };
  const _0x534bcf = {
    key: "music"
  };
  addEventListener("pagehide", () => window.AlasisPageRuntime.send("media-clear", _0x534bcf));
})();