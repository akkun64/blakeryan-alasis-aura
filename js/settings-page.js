(() => {
  const _0x27098b = window.NebulaSettings;
  const _0x5624e7 = _0x298b12 => document.getElementById(_0x298b12);
  function _0x73981f(_0x921f83) {
    const _0x58b3e0 = document.createElement("template");
    _0x58b3e0.innerHTML = _0x921f83.trim();
    return _0x58b3e0.content.firstChild;
  }
  function _0x5d39cc(_0x3b794d, _0x4c8423, _0x132152) {
    if (_0x132152 === undefined) {
      _0x132152 = _0x4c8423;
      _0x4c8423 = null;
    }
    return _0x73981f("<div class=\"set-row\"><div><span class=\"set-label\">" + _0x3b794d + "</span>" + (_0x4c8423 ? "<span class=\"set-hint\">" + _0x4c8423 + "</span>" : "") + "</div></div>").also(_0xc9b6f => {
      _0xc9b6f.appendChild(_0x132152);
    });
  }
  Object.defineProperty(Element.prototype, "also", {
    value(_0x2deb28) {
      _0x2deb28(this);
      return this;
    },
    enumerable: false,
    writable: true,
    configurable: true
  });
  function _0xe46672(_0x31daa, _0x3b6d16) {
    const _0x9754c = _0x73981f("<button class=\"switch" + (_0x27098b.get(_0x31daa) ? " on" : "") + "\" role=\"switch\"></button>");
    _0x9754c.setAttribute("aria-checked", _0x27098b.get(_0x31daa) ? "true" : "false");
    _0x9754c.onclick = () => {
      const _0x2789e3 = !_0x27098b.get(_0x31daa);
      _0x27098b.set(_0x31daa, _0x2789e3);
      _0x9754c.classList.toggle("on", _0x2789e3);
      _0x9754c.setAttribute("aria-checked", _0x2789e3 ? "true" : "false");
      _0x3b6d16?.(_0x2789e3);
    };
    return _0x9754c;
  }
  function _0x593010(_0x30ae7f, _0x53fa2a, _0x91a98c, _0x4f2e37, _0x26b434, _0x41575b) {
    const _0x15014e = _0x73981f("<div class=\"set-range-wrap\"></div>");
    const _0x1cf134 = _0x73981f("<input class=\"set-range\" type=\"range\">");
    const _0x121352 = _0x73981f("<span class=\"set-range-value\"></span>");
    _0x1cf134.min = _0x53fa2a;
    _0x1cf134.max = _0x91a98c;
    _0x1cf134.step = _0x4f2e37;
    _0x1cf134.value = _0x27098b.get(_0x30ae7f);
    const _0x4208d4 = () => {
      const _0x49d7c4 = Number(_0x1cf134.value);
      const _0x3a9f48 = (_0x49d7c4 - Number(_0x53fa2a)) / (Number(_0x91a98c) - Number(_0x53fa2a)) * 100;
      _0x1cf134.style.setProperty("--range-progress", _0x3a9f48 + "%");
      _0x27098b.set(_0x30ae7f, _0x49d7c4);
      _0x121352.textContent = _0x26b434(_0x49d7c4);
      _0x41575b?.(_0x49d7c4);
    };
    _0x4208d4();
    _0x1cf134.oninput = _0x4208d4;
    _0x15014e.appendChild(_0x1cf134);
    _0x15014e.appendChild(_0x121352);
    return _0x15014e;
  }
  function _0x33a49(_0x38a299, _0x4a075f, _0x496ddc) {
    const _0x169ae5 = _0x73981f("<select class=\"set-select\"></select>");
    _0x4a075f.forEach(([_0x53a447, _0x432001]) => {
      const _0x3e6150 = document.createElement("option");
      _0x3e6150.value = _0x53a447;
      _0x3e6150.textContent = _0x432001;
      _0x169ae5.appendChild(_0x3e6150);
    });
    _0x169ae5.value = _0x27098b.get(_0x38a299);
    _0x169ae5.onchange = () => {
      _0x27098b.set(_0x38a299, _0x169ae5.value);
      _0x496ddc?.(_0x169ae5.value);
    };
    return _0x169ae5;
  }
  function _0xfe7c75() {
    const _0x509259 = _0x5624e7("settings-root");
    _0x509259.innerHTML = "";
    const _0x580f37 = _0x73981f("<div class=\"set-card\"><h3>Engines</h3></div>");
    _0x580f37.appendChild(_0x5d39cc("Default engine", null, _0x33a49("engine", [["vanillia", "VanilliaPXY"], ["uv", "UV"], ["scramjet", "SJ"]])));
    _0x580f37.appendChild(_0x5d39cc("Search engine", null, _0x33a49("searchEngine", Object.entries(_0x27098b.SEARCH_URLS).map(([_0x23dccc]) => [_0x23dccc, _0x23dccc[0].toUpperCase() + _0x23dccc.slice(1)]))));
    _0x580f37.appendChild(_0x5d39cc("Transport", null, _0x33a49("transport", [["epoxy", "EP"], ["libcurl", "LC"]])));
    const _0x77bb2a = _0x73981f("<input class=\"set-text\" placeholder=\"wss://example.com/wisp/\" value=\"" + (_0x27098b.get("wispUrl") || "") + "\">");
    _0x77bb2a.onchange = () => _0x27098b.set("wispUrl", _0x77bb2a.value.trim().replace(/\/$/, ""));
    _0x580f37.appendChild(_0x5d39cc("Wisp server", "Leave blank to use Alasis /wisp/.", _0x77bb2a));
    _0x509259.appendChild(_0x580f37);
    const _0x10de40 = [["nebula", "linear-gradient(135deg,#7c6cff,#4cc9f0)", "Normal"], ["midnight", "linear-gradient(135deg,#4361ee,#4cc9f0)", "Midnight"], ["nebula-rose", "linear-gradient(135deg,#f72585,#7209b7)", "Nebula Rose"], ["emerald", "linear-gradient(135deg,#06d6a0,#118ab2)", "Emerald"], ["wine", "#c43b62", "Wine"], ["dark", "#ffffff", "Dark"], ["light", "#3f51b5", "Light"], ["ocean", "#27b7e6", "Ocean"], ["forest", "#43c982", "Forest"], ["sunset", "#ff8b4a", "Sunset"], ["rose", "#ff5f9e", "Rose"], ["amber", "#ffb52e", "Amber"], ["cyan", "#28d7dc", "Cyan"], ["purple", "#a66cff", "Purple"], ["orange", "#ff7a2f", "Orange"], ["lavender", "#c2a2ff", "Lavender"], ["rose-gold", "#e7a1a5", "Rose Gold"], ["mint", "#69e6bb", "Mint"], ["cherry", "#ff3d68", "Cherry"], ["gold", "#e7c35c", "Gold"], ["steel", "#9ba8b8", "Steel"], ["neon", "#39ff9a", "Neon"], ["coral", "#ff806d", "Coral"], ["grape", "#b75cff", "Grape"], ["azure", "#4aa8ff", "Azure"], ["slate", "#718096", "Slate"], ["crimson", "#e53b55", "Crimson"], ["obsidian", "#c7c7c7", "Obsidian"], ["cyber", "#00e5ff", "Cyber"], ["gravity-lab", "#6ee7ff", "Gravity Lab"]];
    const _0x4a9ce8 = _0x73981f("<div class=\"swatches\"></div>");
    _0x10de40.forEach(([_0x58fd21, _0x7a2e29, _0x54e252]) => {
      const _0x3ddfea = _0x73981f("<button class=\"swatch" + (_0x27098b.get("theme") === _0x58fd21 ? " active" : "") + "\" title=\"" + _0x54e252 + "\" aria-label=\"" + _0x54e252 + "\" style=\"background:" + _0x7a2e29 + "\"></button>");
      _0x3ddfea.onclick = () => {
        _0x27098b.set("theme", _0x58fd21);
        _0x4a9ce8.querySelectorAll(".swatch").forEach(_0x18277a => _0x18277a.classList.remove("active"));
        _0x3ddfea.classList.add("active");
      };
      _0x4a9ce8.appendChild(_0x3ddfea);
    });
    const _0x42a38b = _0x73981f("<div class=\"set-card\"><h3>Appearance</h3></div>");
    _0x42a38b.appendChild(_0x5d39cc("Theme", null, _0x4a9ce8));
    _0x42a38b.appendChild(_0x5d39cc("Christmas theme", "Adds seasonal colors and a subtle snowfall effect.", _0xe46672("christmasTheme")));
    _0x42a38b.appendChild(_0x5d39cc("Background", null, _0x33a49("backgroundEffect", Object.entries(window.NebulaBackground?.effects || {
      nebula: "Alasis",
      particles: "Particles",
      birds: "Birds",
      fog: "Fog",
      waves: "Waves",
      clouds: "Clouds",
      globe: "Globe",
      net: "Net",
      trunk: "Trunk",
      topology: "Topology",
      dots: "Dots",
      rings: "Rings",
      halo: "Halo",
      dither: "Dither"
    }))));
    _0x42a38b.appendChild(_0x5d39cc("Animated background", _0xe46672("animateBackground", _0x2eebed => window.NebulaBackground?.setEnabled(_0x2eebed))));
    _0x42a38b.appendChild(_0x5d39cc("Text formatting", null, _0x593010("obfuscationLevel", 0, 4, 1, _0x459f85 => _0x459f85 === 0 ? "Off" : "Level " + _0x459f85)));
    _0x509259.appendChild(_0x42a38b);
    const _0x32f804 = _0x33a49("cloak", [["none", "None (Alasis)"], ["google", "Google"], ["classroom", "Google Classroom"], ["docs", "Google Docs"], ["drive", "Google Drive"], ["canvas", "Canvas LMS"], ["khan", "Khan Academy"]]);
    const _0x4791e8 = _0x73981f("<div class=\"set-card\"><h3>Tab appearance</h3></div>");
    _0x4791e8.appendChild(_0x5d39cc("Preset", null, _0x32f804));
    _0x4791e8.appendChild(_0x5d39cc("Show tabs in sidebar", "Moves open browser tabs from above the address bar into the sidebar.", _0xe46672("tabsInSidebar")));
    _0x509259.appendChild(_0x4791e8);
    const _0x283dfc = _0x73981f("<input class=\"set-text\" value=\"" + _0x27098b.get("panicUrl") + "\">");
    _0x283dfc.onchange = () => _0x27098b.set("panicUrl", _0x283dfc.value.trim() || "https://classroom.google.com");
    const _0x4f8d7a = _0x73981f("<div class=\"set-card\"><h3>Quick exit</h3><p class=\"set-desc\">Press <b>Esc twice</b> to quickly leave the current page.</p></div>");
    _0x4f8d7a.appendChild(_0x5d39cc("Enable quick exit", null, _0xe46672("panic")));
    _0x4f8d7a.appendChild(_0x5d39cc("Leave page warning", null, _0xe46672("beforeUnloadWarning")));
    _0x4f8d7a.appendChild(_0x5d39cc("Redirect to", null, _0x283dfc));
    _0x509259.appendChild(_0x4f8d7a);
    const _0x12c94d = _0x73981f("<div class=\"set-card\"><h3>Injected extensions</h3><p class=\"set-desc\">Extra browser tools injected into the sites you open. Some pages may not support every extension.</p></div>");
    _0x12c94d.appendChild(_0x5d39cc("DevTools", _0xe46672("extensionDevTools")));
    _0x12c94d.appendChild(_0x5d39cc("Dark Web Pages", _0xe46672("extensionDarkPages")));
    _0x12c94d.appendChild(_0x5d39cc("Read Aloud", _0xe46672("extensionReadAloud")));
    _0x12c94d.appendChild(_0x5d39cc("Highlighter", _0xe46672("extensionHighlighter")));
    _0x12c94d.appendChild(_0x5d39cc("Picture-in-Picture", _0xe46672("extensionPictureInPicture")));
    _0x12c94d.appendChild(_0x5d39cc("Text obfuscation", _0xe46672("extensionStealth")));
    _0x509259.appendChild(_0x12c94d);
    const _0x2acb18 = _0x73981f("<div class=\"set-card\"><h3>Alternate launch</h3></div>");
    const _0x5e6907 = _0x73981f("<div class=\"open-row\"></div>");
    const _0xae9019 = new URL("/", window.location.href).href;
    const _0x5f2d00 = _0x73981f("<button class=\"glass-btn primary\">Open in about:blank</button>");
    _0x5f2d00.onclick = () => window.AlasisAlternateLaunch?.open(_0xae9019, "about");
    const _0x1f5eb0 = _0x73981f("<button class=\"glass-btn\">Open in blob</button>");
    _0x1f5eb0.onclick = () => window.AlasisAlternateLaunch?.open(_0xae9019, "blob");
    _0x5e6907.appendChild(_0x5f2d00);
    _0x5e6907.appendChild(_0x1f5eb0);
    _0x2acb18.appendChild(_0x5d39cc("Launch", null, _0x5e6907));
    _0x509259.appendChild(_0x2acb18);
    const _0x1402c0 = _0x73981f("<div class=\"set-card\"><h3>About</h3><p class=\"set-desc\">Alasis v0.2.1</p></div>");
    const _0x3d33eb = _0x73981f("<button class=\"glass-btn danger\">Wipe all local data</button>");
    _0x3d33eb.onclick = () => {
      localStorage.clear();
      sessionStorage.clear();
      if ("caches" in window) {
        caches.keys().then(_0x580e3b => _0x580e3b.forEach(_0x2980cc => caches.delete(_0x2980cc)));
      }
      navigator.serviceWorker.getRegistrations().then(_0x29b2dc => _0x29b2dc.forEach(_0x143bc2 => _0x143bc2.unregister())).then(() => location.reload());
    };
    _0x1402c0.appendChild(_0x5d39cc("Danger zone", "Clears settings, cloaks and service workers", _0x3d33eb));
    _0x509259.appendChild(_0x1402c0);
  }
  window.AlasisSettingsPage = {
    init: _0xfe7c75
  };
})();