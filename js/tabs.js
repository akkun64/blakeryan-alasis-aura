window.NebulaTabs = (() => {
  let _0x9b2dc2 = [];
  let _0x497a30 = null;
  const _0x17daa7 = () => document.getElementById("frame-host");
  const _0x374348 = () => document.getElementById("in-app-tabs");
  function _0x19d34d(_0x4e1c8b, _0x1ad09f, _0x5c654c) {
    const _0x296012 = "ft" + Date.now() + Math.random().toString(36).slice(2, 6);
    const _0x1c4f4f = document.createElement("div");
    _0x1c4f4f.className = "frame-wrap";
    _0x1c4f4f.id = _0x296012;
    _0x1c4f4f.innerHTML = "\n      <div class=\"frame-loading\"></div>\n      <iframe src=\"about:blank\" allow=\"fullscreen; autoplay; clipboard-read; clipboard-write; encrypted-media; gamepad; microphone; camera\" allowfullscreen></iframe>\n    ";
    _0x17daa7().appendChild(_0x1c4f4f);
    const _0x24d0c6 = {
      id: _0x296012,
      url: _0x4e1c8b,
      engine: _0x1ad09f,
      title: _0x5c654c || "New tab",
      icon: null,
      metadataObserver: null,
      wrap: _0x1c4f4f,
      iframe: _0x1c4f4f.querySelector("iframe"),
      loadStart: null
    };
    _0x9b2dc2.push(_0x24d0c6);
    _0x2abf9e(_0x24d0c6, _0x4e1c8b, _0x1ad09f);
    _0x52eecf();
    _0x2199e8(_0x296012);
    return _0x24d0c6;
  }
  async function _0x2abf9e(_0x28ceac, _0x11508e, _0xee687d) {
    if (_0xee687d) {
      _0x28ceac.engine = _0xee687d;
    }
    _0x28ceac.url = _0x11508e;
    _0x28ceac.title = _0x463cb8(_0x11508e);
    const _0x199748 = window.NebulaEngine.urlFor(_0x28ceac.engine, _0x11508e);
    _0x28ceac.wrap.querySelector(".frame-loading").style.width = "35%";
    _0x28ceac.metadataObserver?.disconnect();
    _0x28ceac.icon = null;
    _0x28ceac.iframe.onload = () => {
      _0x28ceac.wrap.querySelector(".frame-loading").style.width = "100%";
      setTimeout(() => _0x28ceac.wrap.querySelector(".frame-loading").style.width = "0", 250);
      window.AlasisExtensions?.attach(_0x28ceac.iframe);
      window.AlasisMediaControls?.watchTab(_0x28ceac);
      _0x4c410c(_0x28ceac);
    };
    _0x52eecf();
    try {
      await window.NebulaEngine.navigate(_0x28ceac.iframe, _0x11508e, _0x28ceac.engine);
    } catch (_0x49358e) {
      console.error("[Alasis] Engine navigation failed:", _0x49358e);
      window.NebulaUI?.toast(_0x49358e.message || "The selected engine could not start.");
    }
  }
  function _0x4c410c(_0x562b9f) {
    _0x562b9f.metadataObserver?.disconnect();
    const _0x41fa32 = () => {
      try {
        const _0x2d823d = _0x562b9f.iframe.contentDocument;
        if (!_0x2d823d) {
          return;
        }
        const _0x4ca08f = _0x2d823d.title?.trim();
        if (_0x4ca08f) {
          _0x562b9f.title = _0x4ca08f;
        }
        const _0x49f841 = _0x2d823d.querySelector("link[rel~=\"icon\"], link[rel=\"shortcut icon\"], link[rel=\"apple-touch-icon\"]");
        if (_0x49f841?.href) {
          _0x562b9f.icon = new URL(_0x49f841.getAttribute("href"), _0x2d823d.baseURI || _0x562b9f.url).href;
        }
        _0x52eecf();
      } catch {}
    };
    _0x41fa32();
    try {
      const _0x2f56f5 = _0x562b9f.iframe.contentDocument;
      if (_0x2f56f5?.documentElement && window.MutationObserver) {
        _0x562b9f.metadataObserver = new MutationObserver(_0x41fa32);
        _0x562b9f.metadataObserver.observe(_0x2f56f5.documentElement, {
          subtree: true,
          childList: true,
          characterData: true,
          attributes: true,
          attributeFilter: ["href", "rel"]
        });
      }
    } catch {}
  }
  function _0x2199e8(_0xc8ed60) {
    _0x497a30 = _0xc8ed60;
    _0x9b2dc2.forEach(_0x3722d8 => _0x3722d8.wrap.classList.toggle("active", _0x3722d8.id === _0xc8ed60));
    _0x52eecf();
    const _0x3445e8 = _0x522e30(_0xc8ed60);
    if (_0x3445e8) {
      if (window.NebulaUI) {
        window.NebulaUI.setOmnibox(_0x3445e8.url);
        window.NebulaUI.enterBrowsing();
      }
    }
  }
  function _0xdcfe07(_0x57129a) {
    const _0x345dc4 = _0x9b2dc2.findIndex(_0x416c5e => _0x416c5e.id === _0x57129a);
    if (_0x345dc4 < 0) {
      return;
    }
    const [_0x3eb85a] = _0x9b2dc2.splice(_0x345dc4, 1);
    _0x3eb85a.iframe.onload = null;
    window.AlasisMediaControls?.detachTab(_0x3eb85a);
    _0x3eb85a.iframe.src = "about:blank";
    _0x3eb85a.wrap.remove();
    const _0x2a7819 = _0x497a30 === _0x57129a;
    if (_0x2a7819) {
      _0x497a30 = null;
    }
    _0x52eecf();
    if (_0x2a7819) {
      if (_0x9b2dc2.length) {
        const _0x32adb7 = _0x9b2dc2[Math.min(_0x345dc4, _0x9b2dc2.length - 1)];
        _0x2199e8(_0x32adb7.id);
      } else {
        window.NebulaUI?.goHome();
      }
    }
  }
  function _0x522e30(_0x555c58) {
    return _0x9b2dc2.find(_0x521b17 => _0x521b17.id === _0x555c58);
  }
  function _0x4bbab2() {
    return _0x9b2dc2;
  }
  function _0x269fec() {
    return _0x9b2dc2.find(_0x21951e => _0x21951e.id === _0x497a30) || null;
  }
  function _0x5d6c62() {
    _0x9b2dc2.forEach(_0x2ce06f => {
      window.AlasisMediaControls?.detachTab(_0x2ce06f);
      _0x2ce06f.iframe.src = "about:blank";
      _0x2ce06f.wrap.remove();
    });
    _0x9b2dc2 = [];
    _0x497a30 = null;
    _0x52eecf();
  }
  function _0x463cb8(_0x3177dc) {
    try {
      return new URL(_0x3177dc).hostname.replace(/^www\./, "");
    } catch {
      return _0x3177dc;
    }
  }
  function _0x52eecf() {
    const _0x1b339c = (_0xf86f5, _0x1fb536) => {
      if (!_0xf86f5) {
        return;
      }
      _0xf86f5.replaceChildren();
      _0xf86f5.setAttribute("aria-label", "Open tabs");
      _0x9b2dc2.forEach(_0x3ebc4b => {
        const _0x1c1319 = document.createElement("div");
        _0x1c1319.className = _0x1fb536 + (_0x3ebc4b.id === _0x497a30 ? " active" : "");
        _0x1c1319.setAttribute("role", "button");
        _0x1c1319.setAttribute("tabindex", "0");
        _0x1c1319.setAttribute("aria-label", _0x3ebc4b.title || "Open tab");
        if (_0x3ebc4b.id === _0x497a30) {
          _0x1c1319.setAttribute("aria-current", "page");
        }
        if (_0x3ebc4b.icon) {
          const _0x5614b2 = document.createElement("img");
          _0x5614b2.className = "t-icon";
          _0x5614b2.src = _0x3ebc4b.icon;
          _0x5614b2.alt = "";
          _0x5614b2.loading = "lazy";
          _0x5614b2.onerror = () => _0x5614b2.remove();
          _0x1c1319.appendChild(_0x5614b2);
        } else {
          const _0x4e0863 = document.createElement("span");
          _0x4e0863.className = "t-icon-fallback";
          _0x4e0863.setAttribute("aria-hidden", "true");
          const _0x321634 = window.lucide?.createElement?.(window.lucide.icons.Globe, {
            width: 16,
            height: 16,
            "stroke-width": 1.8
          });
          if (_0x321634) {
            _0x4e0863.appendChild(_0x321634);
          } else {
            _0x4e0863.textContent = "◎";
          }
          _0x1c1319.appendChild(_0x4e0863);
        }
        const _0x9c9456 = document.createElement("span");
        _0x9c9456.className = "t-title";
        _0x9c9456.textContent = _0x3ebc4b.title || "New tab";
        _0x9c9456.title = _0x3ebc4b.url || _0x3ebc4b.title || "New tab";
        const _0x3100e1 = document.createElement("button");
        _0x3100e1.className = "t-close";
        _0x3100e1.type = "button";
        _0x3100e1.textContent = "×";
        _0x3100e1.title = "Close tab";
        _0x3100e1.setAttribute("aria-label", "Close " + (_0x3ebc4b.title || "tab"));
        _0x1c1319.onclick = _0x550090 => {
          if (_0x550090.target.closest(".t-close")) {
            return;
          }
          _0x2199e8(_0x3ebc4b.id);
        };
        _0x1c1319.onkeydown = _0x1a17e2 => {
          if (_0x1a17e2.key === "Enter" || _0x1a17e2.key === " ") {
            _0x1a17e2.preventDefault();
            _0x2199e8(_0x3ebc4b.id);
          }
        };
        _0x3100e1.onclick = _0x44208f => {
          _0x44208f.stopPropagation();
          _0xdcfe07(_0x3ebc4b.id);
        };
        _0x1c1319.append(_0x9c9456, _0x3100e1);
        _0xf86f5.appendChild(_0x1c1319);
      });
    };
    _0x1b339c(_0x374348(), "iatab");
    _0x1b339c(document.getElementById("sidebar-tab-list"), "side-tab");
    const _0x3ebb49 = document.getElementById("sidebar-tabs");
    if (_0x3ebb49) {
      _0x3ebb49.hidden = _0x9b2dc2.length === 0;
      _0x3ebb49.setAttribute("aria-hidden", _0x9b2dc2.length === 0 ? "true" : "false");
    }
  }
  function _0x51668a(_0x3f3e60) {
    if (_0x3f3e60 !== "sidebar" && _0x3f3e60 !== "top") {
      return;
    }
    const _0x3820d7 = document.getElementById("app");
    if (!_0x3820d7) {
      return;
    }
    _0x3820d7.dataset.tabsLayout = _0x3f3e60;
    try {
      localStorage.setItem("alasis-tabs-layout", _0x3f3e60);
    } catch {}
  }
  function _0x3abd51() {
    let _0x2605ce = "top";
    try {
      const _0x4d6747 = window.NebulaSettings?.get("tabsInSidebar") ? "sidebar" : "top";
      if (_0x4d6747 === "sidebar" || _0x4d6747 === "top") {
        _0x2605ce = _0x4d6747;
      }
    } catch {}
    _0x51668a(_0x2605ce);
  }
  _0x3abd51();
  const _0x259761 = {
    create: _0x19d34d,
    navigate: _0x2abf9e,
    focus: _0x2199e8,
    close: _0xdcfe07,
    closeAll: _0x5d6c62,
    get: _0x522e30,
    all: _0x4bbab2,
    active: _0x269fec,
    hostnameOf: _0x463cb8,
    setLayout: _0x51668a
  };
  return _0x259761;
})();