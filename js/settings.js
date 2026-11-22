const NebulaSettings = (() => {
  const _0x254670 = true;
  const _0x219a5a = "nebula-settings";
  const _0x5ed921 = new Map();
  const _0x385dab = {
    engine: "vanillia",
    theme: "nebula",
    christmasTheme: _0x254670,
    cloak: "none",
    openInAboutBlank: false,
    obfuscationLevel: 4,
    panic: true,
    panicUrl: "https://classroom.google.com",
    searchEngine: "google",
    transport: "epoxy",
    wispUrl: "",
    animateBackground: true,
    backgroundEffect: "topology",
    beforeUnloadWarning: true,
    extensionDevTools: false,
    extensionDarkPages: false,
    extensionReadAloud: false,
    extensionHighlighter: false,
    extensionPictureInPicture: false,
    extensionStealth: false,
    tabsInSidebar: true
  };
  const _0x43b171 = _0x385dab;
  let _0x50a864 = _0x173731();
  function _0x173731() {
    const _0x15f625 = window.__ALASIS_SETTINGS_SNAPSHOT__ || {};
    try {
      return {
        ..._0x43b171,
        ..._0x15f625,
        ...JSON.parse(window.localStorage.getItem(_0x219a5a) || "{}")
      };
    } catch {
      const _0x1a7eaf = {
        ..._0x43b171,
        ..._0x15f625
      };
      return _0x1a7eaf;
    }
  }
  function _0x87baf3() {
    try {
      window.localStorage.setItem(_0x219a5a, JSON.stringify(_0x50a864));
    } catch {
      _0x5ed921.set(_0x219a5a, JSON.stringify(_0x50a864));
    }
  }
  function _0x11a96a(_0x360921) {
    return _0x50a864[_0x360921];
  }
  function _0x447dbe(_0x46af50, _0x41483e) {
    _0x50a864[_0x46af50] = _0x41483e;
    _0x87baf3();
    _0x1aaaba(_0x46af50, _0x41483e);
  }
  function _0x1aaaba(_0x27f9f3, _0x1df8f8) {
    if (_0x27f9f3 === "theme") {
      const _0x487e44 = document.getElementById("app");
      if (_0x487e44) {
        _0x487e44.dataset.theme = _0x1df8f8;
      }
      document.body.dataset.theme = _0x1df8f8;
      document.documentElement.dataset.theme = _0x1df8f8;
      const _0x441f6e = document.querySelector("meta[name=\"theme-color\"]");
      if (_0x441f6e) {
        _0x441f6e.content = document.documentElement.dataset.theme === "light" ? "#ffffff" : getComputedStyle(document.body).getPropertyValue("--bg");
      }
      window.NebulaBackground?.setTheme();
    }
    if (_0x27f9f3 === "christmasTheme") {
      const _0x5dd2bd = !!_0x1df8f8;
      document.documentElement.dataset.christmas = _0x5dd2bd ? "on" : "off";
      document.body.dataset.christmas = _0x5dd2bd ? "on" : "off";
      const _0x4085eb = document.getElementById("app");
      if (_0x4085eb) {
        _0x4085eb.dataset.christmas = _0x5dd2bd ? "on" : "off";
      }
    }
    if (_0x27f9f3 === "backgroundEffect") {
      window.NebulaBackground?.setEffect(_0x1df8f8);
    }
    if (_0x27f9f3 === "animateBackground") {
      window.NebulaBackground?.setEnabled(_0x1df8f8);
    }
    if (_0x27f9f3 === "obfuscationLevel") {
      window.Stealth?.setLevel(_0x1df8f8);
      window.AlasisExtensions?.refresh();
    }
    if (_0x27f9f3 === "tabsInSidebar") {
      window.NebulaTabs?.setLayout(_0x1df8f8 ? "sidebar" : "top");
    }
    if (_0x27f9f3.startsWith("extension")) {
      window.AlasisExtensions?.refresh();
    }
  }
  function _0x124c5d() {
    _0x1aaaba("theme", _0x50a864.theme);
    _0x1aaaba("christmasTheme", _0x50a864.christmasTheme);
    _0x1aaaba("backgroundEffect", _0x50a864.backgroundEffect);
    _0x1aaaba("animateBackground", _0x50a864.animateBackground);
    _0x1aaaba("obfuscationLevel", _0x50a864.obfuscationLevel);
    _0x1aaaba("tabsInSidebar", _0x50a864.tabsInSidebar);
    _0x18347d();
    _0x5b9461();
    _0x55794f();
  }
  const _0xa24c67 = {
    none: null,
    google: {
      title: "Google",
      icon: "https://www.google.com/favicon.ico"
    },
    classroom: {
      title: "Home - Classroom",
      icon: "https://ssl.gstatic.com/classroom/favicon.png"
    },
    docs: {
      title: "Google Docs",
      icon: "https://ssl.gstatic.com/docs/doclist/images/infinite_arrow_favicon_5.ico"
    },
    drive: {
      title: "My Drive - Google Drive",
      icon: "https://ssl.gstatic.com/images/branding/product/1x/drive_2020q4_32dp.png"
    },
    canvas: {
      title: "Canvas",
      icon: "https://du11hjcvx0uqb.cloudfront.net/dist/images/favicon-e10d657a73.ico"
    },
    khan: {
      title: "Dashboard | Khan Academy",
      icon: "https://cdn.kastatic.org/images/favicon-icons/favicon-32x32.png"
    }
  };
  function _0x18347d() {
    const _0x1ddfcb = _0xa24c67[_0x50a864.cloak];
    document.title = _0x1ddfcb ? _0x1ddfcb.title : "Alasis";
    let _0x354d6f = document.querySelector("link[rel=icon]");
    if (!_0x354d6f) {
      _0x354d6f = document.createElement("link");
      _0x354d6f.rel = "icon";
      document.head.appendChild(_0x354d6f);
    }
    _0x354d6f.href = _0x1ddfcb ? _0x1ddfcb.icon : new URL("img/icon.svg", window.AlasisRuntime?.baseURL || document.baseURI).href;
  }
  function _0x1fd66a() {
    const _0x1fa408 = document.getElementById("frame-host");
    if (_0x1fa408) {
      _0x1fa408.innerHTML = "";
    }
  }
  function _0x3d2976() {
    _0x1fd66a();
    if (_0x50a864.panicUrl) {
      location.replace(_0x50a864.panicUrl);
    } else {
      _0x1fd66a();
    }
  }
  function _0x55794f() {
    if (_0x55794f.done) {
      return;
    }
    _0x55794f.done = true;
    window.addEventListener("beforeunload", _0x1c5130 => {
      if (!_0x50a864.beforeUnloadWarning) {
        return;
      }
      _0x1c5130.preventDefault();
      _0x1c5130.returnValue = "";
    });
  }
  function _0x5b9461() {
    if (_0x5b9461.done) {
      return;
    }
    _0x5b9461.done = true;
    let _0x946250 = 0;
    window.addEventListener("keydown", _0x2c7252 => {
      if (_0x2c7252.key === "Escape" && _0x50a864.panic) {
        const _0x386f1f = Date.now();
        if (_0x386f1f - _0x946250 < 400) {
          _0x3d2976();
        }
        _0x946250 = _0x386f1f;
      }
      if (_0x2c7252.altKey && _0x2c7252.key.toLowerCase() === "h") {
        _0x2c7252.preventDefault();
        window.NebulaUI?.goHome();
      }
    });
  }
  const _0x42d1ae = {
    get: _0x11a96a,
    set: _0x447dbe,
    applyAll: _0x124c5d,
    applyCloak: _0x18347d,
    goPanic: _0x3d2976,
    wipeUI: _0x1fd66a,
    CLOAKS: _0xa24c67,
    ENGINE_NAMES: {
      vanillia: "VanilliaPXY",
      uv: "Ultraviolet",
      scramjet: "SJ"
    },
    SEARCH_URLS: {
      google: "https://www.google.com/search?q=%s",
      bing: "https://www.bing.com/search?q=%s",
      duckduckgo: "https://duckduckgo.com/?q=%s",
      brave: "https://search.brave.com/search?q=%s",
      startpage: "https://www.startpage.com/sp/search?query=%s",
      searx: "https://searx.be/search?q=%s"
    }
  };
  return _0x42d1ae;
})();
window.NebulaSettings = NebulaSettings;