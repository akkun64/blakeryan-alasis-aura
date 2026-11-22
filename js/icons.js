window.NebulaIcons = (() => {
  const _0x101704 = new Map();
  let _0x4534a0 = null;
  let _0x3dbd47 = null;
  function _0x1f9cb4(_0xf25226) {
    return String(_0xf25226 || "").trim().split(/[-_\s]+/).filter(Boolean).map(_0x984d62 => _0x984d62[0].toUpperCase() + _0x984d62.slice(1)).join("");
  }
  function _0x591652() {
    if (window.lucide) {
      return Promise.resolve(window.lucide);
    }
    if (_0x3dbd47) {
      return _0x3dbd47;
    }
    _0x3dbd47 = new Promise((_0x4692c5, _0x1a793d) => {
      const _0x1f5aad = document.querySelector("script[data-alasis-lucide]");
      const _0x35434e = _0x1f5aad || document.createElement("script");
      _0x35434e.src = "/vendor/lucide.min.js";
      _0x35434e.async = true;
      _0x35434e.dataset.alasisLucide = "true";
      _0x35434e.onload = () => window.lucide ? _0x4692c5(window.lucide) : _0x1a793d(new Error("Lucide loaded without its global API"));
      _0x35434e.onerror = () => _0x1a793d(new Error("Could not load the local Lucide library"));
      if (!_0x1f5aad) {
        document.head.appendChild(_0x35434e);
      }
    }).catch(_0x122a99 => {
      _0x3dbd47 = null;
      console.error("[Alasis icons] Lucide failed to load:", _0x122a99);
      return null;
    });
    return _0x3dbd47;
  }
  function _0x2ca1fd(_0x55e3f1, _0x363277 = "lucide-icon", _0x1936a8 = 16, _0x226b58 = 1.75) {
    const _0x2c0dbc = window.lucide;
    if (!_0x2c0dbc || !_0x55e3f1) {
      return "";
    }
    const _0x2a6d86 = _0x1f9cb4(_0x55e3f1);
    const _0x3f0d00 = [_0x2a6d86, _0x363277, _0x1936a8, _0x226b58].join(":");
    if (_0x101704.has(_0x3f0d00)) {
      return _0x101704.get(_0x3f0d00);
    }
    let _0x2b3dd3 = null;
    try {
      const _0x23972f = _0x2c0dbc[_0x2a6d86] || _0x2c0dbc.icons?.[_0x55e3f1];
      const _0x532c2f = {
        width: String(_0x1936a8),
        height: String(_0x1936a8),
        "stroke-width": String(_0x226b58),
        class: _0x363277,
        "aria-hidden": "true",
        focusable: "false"
      };
      if (typeof _0x23972f === "function") {
        _0x2b3dd3 = _0x23972f(_0x532c2f);
      } else if (_0x23972f && typeof _0x2c0dbc.createElement === "function") {
        _0x2b3dd3 = _0x2c0dbc.createElement(_0x23972f, _0x532c2f);
      }
      if (_0x2b3dd3 && _0x2b3dd3.nodeType === 1 && _0x2b3dd3.tagName.toLowerCase() === "svg") {
        _0x2b3dd3.setAttribute("class", _0x363277);
        _0x2b3dd3.setAttribute("width", String(_0x1936a8));
        _0x2b3dd3.setAttribute("height", String(_0x1936a8));
        _0x2b3dd3.setAttribute("stroke-width", String(_0x226b58));
        _0x2b3dd3.setAttribute("aria-hidden", "true");
        _0x2b3dd3.setAttribute("focusable", "false");
      } else {
        _0x2b3dd3 = null;
      }
    } catch (_0x23cdda) {
      console.warn("[Alasis icons] Could not render \"" + _0x55e3f1 + "\":", _0x23cdda);
    }
    const _0x17df9d = _0x2b3dd3?.outerHTML || "";
    _0x101704.set(_0x3f0d00, _0x17df9d);
    return _0x17df9d;
  }
  function _0x533249(_0x3e51ac = document) {
    const _0x767ba1 = [];
    if (_0x3e51ac instanceof Element && _0x3e51ac.matches("[data-icon]")) {
      _0x767ba1.push(_0x3e51ac);
    }
    if (_0x3e51ac.querySelectorAll) {
      _0x767ba1.push(..._0x3e51ac.querySelectorAll("[data-icon]"));
    }
    _0x767ba1.forEach(_0x136862 => {
      const _0x1e146e = _0x136862.dataset.icon;
      if (!_0x1e146e) {
        return;
      }
      const _0xb17527 = _0x136862.firstElementChild;
      if (_0xb17527?.tagName?.toLowerCase() === "svg" && _0xb17527.dataset.alasisIcon === _0x1e146e) {
        return;
      }
      const _0x2af5fd = _0x2ca1fd(_0x1e146e, _0x136862.dataset.iconClass || "lucide-icon", Number(_0x136862.dataset.iconSize) || 16);
      if (!_0x2af5fd) {
        _0x136862.replaceChildren();
        _0x136862.dataset.iconRendered = "false";
        return;
      }
      _0x136862.innerHTML = _0x2af5fd;
      const _0x55cab4 = _0x136862.firstElementChild;
      if (_0x55cab4) {
        _0x55cab4.dataset.alasisIcon = _0x1e146e;
        _0x136862.dataset.iconRendered = "true";
      }
    });
  }
  function _0x1dc3b1() {
    if (_0x4534a0 || !document.documentElement) {
      return;
    }
    _0x4534a0 = new MutationObserver(_0x538fbb => {
      for (const _0x3ac12e of _0x538fbb) {
        if (_0x3ac12e.type === "attributes" && _0x3ac12e.target.matches?.("[data-icon]")) {
          _0x533249(_0x3ac12e.target);
        }
        for (const _0x4e4dfd of _0x3ac12e.addedNodes || []) {
          if (_0x4e4dfd.nodeType === Node.ELEMENT_NODE) {
            _0x533249(_0x4e4dfd);
          }
        }
      }
    });
    _0x4534a0.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-icon"]
    });
  }
  function _0x269131() {
    _0x591652().then(_0x603882 => {
      if (!_0x603882) {
        return;
      }
      _0x533249();
      _0x1dc3b1();
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x269131, {
      once: true
    });
  } else {
    _0x269131();
  }
  const _0x4827db = {
    svg: _0x2ca1fd,
    render: _0x533249,
    init: _0x269131
  };
  return _0x4827db;
})();