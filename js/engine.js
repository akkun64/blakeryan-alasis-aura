window.NebulaEngine = (() => {
  const _0x44f38e = {
    sjReady: false,
    sjController: null,
    frames: new WeakMap()
  };
  function _0x2ef886(_0x1484ae) {
    const _0x4e6865 = window.AlasisRuntime?.baseURL || window.location.origin + "/";
    return new URL(_0x1484ae.startsWith("/") ? _0x1484ae.slice(1) : _0x1484ae, _0x4e6865).href;
  }
  function _0x33bba7(_0x4e856a) {
    const _0x453ca2 = _0x2ef886(_0x4e856a);
    if ([...document.scripts].some(_0x59be10 => _0x59be10.src === _0x453ca2)) {
      return Promise.resolve();
    }
    return new Promise((_0x540d2c, _0x3c5a1d) => {
      const _0x34be46 = document.createElement("script");
      _0x34be46.src = _0x453ca2;
      _0x34be46.onload = _0x540d2c;
      _0x34be46.onerror = () => _0x3c5a1d(new Error("Failed to load " + _0x453ca2));
      document.head.appendChild(_0x34be46);
    });
  }
  async function _0x4ce513() {
    if (_0x44f38e.sjReady) {
      return;
    }
    if (!("serviceWorker" in navigator)) {
      throw new Error("Alasis proxy requires service worker support.");
    }
    await _0x33bba7("/sj/corridor/corridor.js");
    await _0x33bba7("/sj/controller/controller.api.js");
    await navigator.serviceWorker.register(_0x2ef886("/sj/sw.js"), {
      scope: _0x2ef886("/")
    });
    await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      await new Promise((_0x5d1b98, _0x3916a5) => {
        const _0x4a1b1a = setTimeout(() => _0x3916a5(new Error("Alasis proxy service worker did not take control.")), 10000);
        navigator.serviceWorker.addEventListener("controllerchange", () => {
          clearTimeout(_0x4a1b1a);
          _0x5d1b98();
        }, {
          once: true
        });
      });
    }
    const _0x41e104 = window.$corridorController;
    if (!_0x41e104?.Controller) {
      throw new Error("Alasis proxy controller did not load.");
    }
    await _0x33bba7("/sj/transport/index.js");
    const _0x215d9b = await fetch(_0x2ef886("/api/scramjet/config"), {
      cache: "no-store"
    }).then(async _0x4ec567 => {
      const _0x530332 = await _0x4ec567.json().catch(() => ({}));
      if (!_0x4ec567.ok || !_0x530332.wisp) {
        throw new Error(_0x530332.error || "Alasis Wisp server is not configured.");
      }
      return _0x530332;
    });
    const _0x808ece = window.EpoxyTransport?.default;
    if (!_0x808ece) {
      throw new Error("Alasis transport bundle did not load.");
    }
    const _0x531ee3 = {
      wisp: _0x215d9b.wisp
    };
    const _0x473688 = new _0x808ece(_0x531ee3);
    await _0x473688.init();
    _0x44f38e.sjController = new _0x41e104.Controller({
      serviceworker: navigator.serviceWorker.controller,
      transport: _0x473688,
      config: {
        prefix: "/~/sj/",
        corridorPath: _0x2ef886("/sj/corridor/corridor.js"),
        injectPath: _0x2ef886("/sj/controller/controller.inject.js"),
        wasmPath: _0x2ef886("/sj/corridor/corridor.wasm")
      }
    });
    await _0x44f38e.sjController.wait();
    _0x44f38e.sjReady = true;
  }
  function _0x227b05(_0x528e7b) {
    return _0x2ef886("/vanillia?url=" + encodeURIComponent(_0x528e7b));
  }
  function _0x5cefa8(_0x3c24dd, _0x10533d) {
    if (_0x3c24dd === "scramjet") {
      return "about:blank";
    }
    return _0x227b05(_0x10533d);
  }
  async function _0x12f143(_0x1c606e, _0x5478e1, _0x37945f) {
    if (_0x37945f === "scramjet") {
      await _0x4ce513();
      let _0x3b17db = _0x44f38e.frames.get(_0x1c606e);
      if (!_0x3b17db) {
        _0x3b17db = _0x44f38e.sjController.createFrame(_0x1c606e);
        _0x44f38e.frames.set(_0x1c606e, _0x3b17db);
      }
      _0x3b17db.go(_0x5478e1);
      return;
    }
    _0x1c606e.src = _0x227b05(_0x5478e1);
  }
  async function _0x201172(_0x2bd0db) {
    if (_0x2bd0db === "scramjet") {
      await _0x4ce513();
    }
  }
  async function _0x3e71f0() {}
  const _0x12fb19 = {
    ensure: _0x201172,
    ensureTransport: _0x3e71f0,
    navigate: _0x12f143,
    urlFor: _0x5cefa8,
    vanilliaUrl: _0x227b05,
    state: _0x44f38e
  };
  return _0x12fb19;
})();