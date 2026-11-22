(() => {
  const _0x42d041 = document.getElementById("viewstack");
  if (!_0x42d041) {
    return;
  }
  const _0x593628 = [["goguardian", "GoGuardian"], ["securly", "Securly"], ["lightspeed", "Lightspeed"], ["blocksi", "Blocksi"], ["aristotle", "Aristotle"], ["linewize", "Linewize"], ["contentkeeper", "ContentKeeper"]];
  _0x42d041.innerHTML = "\n    <section class=\"linkgen-page\">\n      <div class=\"linkgen-card\">\n        <header class=\"linkgen-heading\"><div><h1 class=\"linkgen-card-header\">Linkgen</h1><p class=\"linkgen-heading-subtitle\">Find approved resources for your selected filters.</p></div><span class=\"linkgen-heading-mark\" aria-hidden=\"true\"><span></span><span></span><span></span></span></header>\n        <section class=\"linkgen-row linkgen-filter-row\">\n          <div class=\"linkgen-row-text\">\n            <div class=\"linkgen-row-title\">Filtering platforms</div><p class=\"linkgen-row-subtext\">Select one or more providers.</p>\n          </div>\n          <div class=\"linkgen-row-control\">\n            <div class=\"linkgen-select\" id=\"linkgen-provider-select\">\n              <button class=\"linkgen-select-trigger\" type=\"button\" aria-haspopup=\"listbox\" aria-expanded=\"false\">\n                <span class=\"linkgen-select-label\">GoGuardian</span><span class=\"linkgen-select-chevron\" aria-hidden=\"true\">⌄</span>\n              </button>\n              <ul class=\"linkgen-select-menu\" role=\"listbox\" aria-label=\"Filtering platforms\" aria-multiselectable=\"true\"></ul>\n            </div>\n          </div>\n        </section>\n        <section class=\"linkgen-row\">\n          <div class=\"linkgen-row-text\">\n            <div class=\"linkgen-row-title\">How many</div>\n            <p class=\"linkgen-row-subtext\">Choose how many links to generate, up to five.</p>\n          </div>\n          <div class=\"linkgen-row-control linkgen-count\">\n            <button class=\"linkgen-count-btn\" id=\"linkgen-minus\" type=\"button\" aria-label=\"Fewer links\">−</button>\n            <span class=\"linkgen-count-value\" id=\"linkgen-count\">1</span>\n            <button class=\"linkgen-count-btn\" id=\"linkgen-plus\" type=\"button\" aria-label=\"More links\">+</button>\n          </div>\n        </section>\n        <footer class=\"linkgen-footer\">\n          <button class=\"linkgen-generate-btn\" id=\"linkgen-generate\" type=\"button\">Generate links</button>\n          <div class=\"linkgen-status\" id=\"linkgen-status\" role=\"status\" aria-live=\"polite\"></div>\n          <div class=\"linkgen-results\" id=\"linkgen-results\" hidden></div>\n        </footer>\n      </div>\n    </section>";
  const _0x35144b = _0x42d041.querySelector("#linkgen-provider-select");
  const _0x1e500b = _0x35144b.querySelector(".linkgen-select-trigger");
  const _0x125f46 = _0x35144b.querySelector(".linkgen-select-label");
  const _0x5dce9d = _0x35144b.querySelector(".linkgen-select-menu");
  const _0x4f5542 = _0x42d041.querySelector("#linkgen-count");
  const _0x2c3280 = _0x42d041.querySelector("#linkgen-minus");
  const _0x8140a9 = _0x42d041.querySelector("#linkgen-plus");
  const _0x28022d = _0x42d041.querySelector("#linkgen-generate");
  const _0x7e0de9 = _0x42d041.querySelector("#linkgen-status");
  const _0x3a0add = _0x42d041.querySelector("#linkgen-results");
  const _0x191a33 = new Set(["goguardian"]);
  let _0x5d844c = 1;
  let _0x13a539 = null;
  let _0x25180f = false;
  const _0x5aaf0b = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m5 12 4 4L19 6\"/></svg>";
  const _0x7f5180 = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"8\" y=\"8\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3\"/></svg>";
  const _0x3664fb = "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m5 12 4 4L19 6\"/></svg>";
  function _0x3b2826() {
    _0x5dce9d.replaceChildren();
    _0x593628.forEach(([_0x21b017, _0x319a94]) => {
      const _0x1f1902 = document.createElement("li");
      _0x1f1902.className = "linkgen-select-option" + (_0x191a33.has(_0x21b017) ? " selected" : "");
      _0x1f1902.setAttribute("role", "option");
      _0x1f1902.setAttribute("aria-selected", String(_0x191a33.has(_0x21b017)));
      _0x1f1902.tabIndex = 0;
      const _0x30c757 = document.createElement("span");
      _0x30c757.className = "linkgen-check";
      _0x30c757.innerHTML = _0x5aaf0b;
      const _0x40eeb3 = document.createElement("span");
      _0x40eeb3.textContent = _0x319a94;
      _0x1f1902.append(_0x30c757, _0x40eeb3);
      _0x1f1902.addEventListener("click", () => _0x46d051(_0x21b017));
      _0x1f1902.addEventListener("keydown", _0x5cfdc0 => {
        if (_0x5cfdc0.key === "Enter" || _0x5cfdc0.key === " ") {
          _0x5cfdc0.preventDefault();
          _0x46d051(_0x21b017);
        }
      });
      _0x5dce9d.appendChild(_0x1f1902);
    });
    const _0xa06ea8 = _0x593628.filter(([_0x52aa2a]) => _0x191a33.has(_0x52aa2a)).map(([, _0x42bf9b]) => _0x42bf9b);
    _0x125f46.textContent = _0xa06ea8.length === 0 ? "Choose filters" : _0xa06ea8.length === 1 ? _0xa06ea8[0] : _0xa06ea8.length + " filters selected";
    _0x1e500b.classList.toggle("empty", _0xa06ea8.length === 0);
  }
  function _0x46d051(_0x36a921) {
    if (_0x191a33.has(_0x36a921)) {
      _0x191a33.delete(_0x36a921);
    } else {
      _0x191a33.add(_0x36a921);
    }
    _0x3b2826();
    _0x3a0add.hidden = true;
    _0x7e0de9.textContent = "";
  }
  function _0x400eef(_0x2aece2) {
    _0x5d844c = Math.max(1, Math.min(5, _0x2aece2));
    _0x4f5542.textContent = String(_0x5d844c);
    _0x2c3280.disabled = _0x5d844c === 1 || _0x28022d.disabled;
    _0x8140a9.disabled = _0x5d844c === 5 || _0x28022d.disabled;
  }
  _0x1e500b.addEventListener("click", () => {
    const _0x3f4046 = _0x35144b.classList.toggle("open");
    _0x1e500b.setAttribute("aria-expanded", String(_0x3f4046));
  });
  document.addEventListener("pointerdown", _0x54287e => {
    if (!_0x35144b.contains(_0x54287e.target)) {
      _0x35144b.classList.remove("open");
      _0x1e500b.setAttribute("aria-expanded", "false");
    }
  });
  _0x1e500b.addEventListener("keydown", _0x1a372d => {
    if (_0x1a372d.key === "Escape") {
      _0x35144b.classList.remove("open");
      _0x1e500b.setAttribute("aria-expanded", "false");
    }
  });
  _0x2c3280.addEventListener("click", () => _0x400eef(_0x5d844c - 1));
  _0x8140a9.addEventListener("click", () => _0x400eef(_0x5d844c + 1));
  function _0x513257(_0x3e6806) {
    const _0x996d0 = typeof _0x3e6806 === "string" ? _0x3e6806 : _0x3e6806?.url;
    if (typeof _0x996d0 !== "string" || !_0x996d0.trim()) {
      return null;
    }
    try {
      const _0xf309e7 = new URL(_0x996d0.trim());
      if (_0xf309e7.protocol !== "https:" || !_0xf309e7.hostname || _0xf309e7.username || _0xf309e7.password) {
        return null;
      }
      const _0x510738 = typeof _0x3e6806?.title === "string" && _0x3e6806.title.trim() ? _0x3e6806.title.trim() : _0xf309e7.hostname;
      return {
        url: _0xf309e7.href,
        title: _0x510738,
        verifiedAt: typeof _0x3e6806?.verifiedAt === "string" ? _0x3e6806.verifiedAt : ""
      };
    } catch {
      return null;
    }
  }
  async function _0x3d0c8d() {
    if (_0x13a539 || _0x25180f) {
      return _0x13a539;
    }
    _0x25180f = true;
    try {
      const _0x32a023 = await fetch("/data/linkgen-catalog.json", {
        cache: "no-store",
        credentials: "same-origin"
      });
      if (!_0x32a023.ok) {
        throw new Error("The approved-link catalog could not be loaded (" + _0x32a023.status + ").");
      }
      _0x13a539 = await _0x32a023.json();
      return _0x13a539;
    } finally {
      _0x25180f = false;
    }
  }
  function _0x23a6bb(_0x458a8b) {
    if (!_0x191a33.size) {
      return [];
    }
    const _0x5363c6 = new Map();
    for (const _0x3b814d of _0x191a33) {
      const _0x8b70a1 = _0x458a8b?.providers?.[_0x3b814d];
      if (!Array.isArray(_0x8b70a1)) {
        continue;
      }
      for (const _0x55b831 of _0x8b70a1) {
        const _0x96291b = _0x513257(_0x55b831);
        if (!_0x96291b) {
          continue;
        }
        const _0x1d7936 = _0x5363c6.get(_0x96291b.url);
        if (!_0x1d7936 || !_0x1d7936.verifiedAt && _0x96291b.verifiedAt) {
          _0x5363c6.set(_0x96291b.url, _0x96291b);
        }
      }
    }
    return [..._0x5363c6.values()];
  }
  function _0x2e84a1(_0xd6d1bb) {
    const _0x416b11 = _0xd6d1bb.slice();
    for (let _0x17c7ef = _0x416b11.length - 1; _0x17c7ef > 0; _0x17c7ef--) {
      const _0x52b11a = Math.floor(Math.random() * (_0x17c7ef + 1));
      [_0x416b11[_0x17c7ef], _0x416b11[_0x52b11a]] = [_0x416b11[_0x52b11a], _0x416b11[_0x17c7ef]];
    }
    return _0x416b11;
  }
  function _0x2f9374(_0x56241e) {
    _0x3a0add.replaceChildren();
    const _0xc5dced = document.createElement("div");
    _0xc5dced.className = "linkgen-results-head";
    _0xc5dced.textContent = _0x56241e.length + " approved link" + (_0x56241e.length === 1 ? "" : "s");
    _0x3a0add.appendChild(_0xc5dced);
    _0x56241e.forEach(_0x3b25b1 => {
      const _0x45edf4 = document.createElement("div");
      _0x45edf4.className = "linkgen-field";
      const _0x3f4068 = document.createElement("span");
      _0x3f4068.className = "linkgen-field-type";
      _0x3f4068.textContent = _0x3b25b1.title;
      const _0xe1e385 = document.createElement("input");
      _0xe1e385.className = "linkgen-field-input";
      _0xe1e385.type = "text";
      _0xe1e385.readOnly = true;
      _0xe1e385.value = _0x3b25b1.url;
      _0xe1e385.setAttribute("aria-label", "Generated link for " + _0x3b25b1.title);
      _0xe1e385.addEventListener("focus", () => _0xe1e385.select());
      const _0x390c6c = document.createElement("button");
      _0x390c6c.type = "button";
      _0x390c6c.className = "linkgen-copy-btn";
      _0x390c6c.setAttribute("aria-label", "Copy " + _0x3b25b1.title);
      _0x390c6c.innerHTML = _0x7f5180;
      _0x390c6c.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(_0x3b25b1.url);
          _0x390c6c.classList.add("copied");
          _0x390c6c.innerHTML = _0x3664fb;
          _0x390c6c.setAttribute("aria-label", "Copied");
          setTimeout(() => {
            _0x390c6c.classList.remove("copied");
            _0x390c6c.innerHTML = _0x7f5180;
            _0x390c6c.setAttribute("aria-label", "Copy " + _0x3b25b1.title);
          }, 1200);
        } catch {
          _0x7e0de9.textContent = "Clipboard access was blocked. Select the link to copy it manually.";
        }
      });
      _0x45edf4.append(_0x3f4068, _0xe1e385, _0x390c6c);
      _0x3a0add.appendChild(_0x45edf4);
    });
    _0x3a0add.hidden = false;
  }
  _0x28022d.addEventListener("click", async () => {
    if (!_0x191a33.size) {
      _0x7e0de9.textContent = "Choose at least one filtering platform.";
      return;
    }
    _0x28022d.disabled = true;
    _0x28022d.textContent = "Loading approved links…";
    _0x400eef(_0x5d844c);
    _0x7e0de9.textContent = "";
    _0x3a0add.hidden = true;
    try {
      const _0xe26a07 = await _0x3d0c8d();
      const _0x58c817 = _0x23a6bb(_0xe26a07);
      if (!_0x58c817.length) {
        _0x7e0de9.textContent = "No verified links are configured for every selected filter yet.";
        return;
      }
      const _0x1b7bb3 = _0x2e84a1(_0x58c817).slice(0, _0x5d844c);
      _0x2f9374(_0x1b7bb3);
      _0x7e0de9.textContent = "Generated " + _0x1b7bb3.length + " link" + (_0x1b7bb3.length === 1 ? "" : "s") + " from the approved catalog.";
    } catch (_0x1facd1) {
      _0x7e0de9.textContent = _0x1facd1.message || "Could not load the approved-link catalog.";
    } finally {
      _0x28022d.disabled = false;
      _0x28022d.textContent = "Generate links";
      _0x400eef(_0x5d844c);
    }
  });
  _0x3b2826();
  _0x400eef(1);
})();