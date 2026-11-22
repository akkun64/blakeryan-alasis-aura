window.NebulaUI = (() => {
  const _0x4c69e7 = _0x4dd867 => document.getElementById(_0x4dd867);
  function _0x1e66db(_0x510529, _0x5ee1fa = "desc") {
    const _0x1a47d1 = document.createElement("button");
    _0x1a47d1.className = "card";
    _0x1a47d1.innerHTML = "<span class=\"card-icon\">\n        <img class=\"card-favicon\" src=\"img/icons/" + _0x510529.icon + ".svg?v=3\" alt=\"\" loading=\"lazy\">\n      </span>\n      <span class=\"card-name\"></span>\n      <span class=\"card-host\"></span>";
    _0x1a47d1.querySelector(".card-name").textContent = _0x510529.name;
    _0x1a47d1.querySelector(".card-host").textContent = _0x5ee1fa && _0x510529[_0x5ee1fa] || _0x29d6f8(_0x510529.url);
    _0x1a47d1.querySelector(".card-favicon").addEventListener("error", function () {
      this.style.display = "none";
    });
    _0x1a47d1.onclick = () => _0x4fad94(_0x510529.url);
    return _0x1a47d1;
  }
  function _0x29d6f8(_0x2fbbc1) {
    try {
      return new URL(_0x2fbbc1).hostname.replace(/^www\./, "");
    } catch {
      return _0x2fbbc1;
    }
  }
  function _0x14443e(_0x3099de, _0x22382b, _0x5ee822) {
    const _0x343b0e = _0x4c69e7(_0x3099de);
    _0x343b0e.innerHTML = "";
    _0x22382b.forEach(_0x4267cf => _0x343b0e.appendChild(_0x1e66db(_0x4267cf, _0x5ee822)));
    if (!_0x22382b.length) {
      _0x343b0e.innerHTML = "<div class=\"empty-state\">Nothing found.</div>";
    }
  }
  function _0x3c1f43() {
    const _0x134533 = _0x4c69e7("home-tip");
    if (!_0x134533) {
      return;
    }
    const _0x4e7626 = ["Press esc twice to panic escape", "VanilliaPXY is in beta, so don't expect crazy things from it", "Join the discord server!", "More games coming soon!", "Blake is tuff vro"];
    let _0x3ecfd8 = -1;
    const _0xe2543d = () => {
      let _0x1d3969 = Math.floor(Math.random() * _0x4e7626.length);
      if (_0x4e7626.length > 1) {
        while (_0x1d3969 === _0x3ecfd8) {
          _0x1d3969 = Math.floor(Math.random() * _0x4e7626.length);
        }
      }
      _0x3ecfd8 = _0x1d3969;
      if (_0x1d3969 === 2) {
        _0x134533.innerHTML = "Join the <a href=\"https://discord.gg/uwpEXzW3qY\" target=\"_blank\" rel=\"noopener noreferrer\">discord server</a>!";
      } else {
        _0x134533.textContent = _0x4e7626[_0x1d3969];
      }
    };
    _0xe2543d();
    setInterval(_0xe2543d, 20000);
  }
  function _0xde119(_0x3e4071) {
    let _0x3d7580 = (_0x3e4071 || "").trim();
    if (!_0x3d7580) {
      return null;
    }
    if (/^(https?:\/\/)/i.test(_0x3d7580)) {
      return _0x3d7580;
    }
    if (/^[\w-]+(\.[\w-]+)+(:\d+)?(\/\S*)?$/.test(_0x3d7580)) {
      return "https://" + _0x3d7580;
    }
    return _0x29f72b(_0x3d7580);
  }
  function _0x29f72b(_0x3ffbe5) {
    const _0x128cb3 = window.NebulaSettings.SEARCH_URLS[window.NebulaSettings.get("searchEngine")] || window.NebulaSettings.SEARCH_URLS.google;
    return _0x128cb3.replace("%s", encodeURIComponent(_0x3ffbe5));
  }
  let _0x2d7ddc = {
    url: null,
    engine: null,
    time: 0
  };
  function _0x4fad94(_0x2639e0, _0x45c51f) {
    const _0x46eef4 = _0xde119(_0x2639e0);
    if (!_0x46eef4) {
      return;
    }
    const _0x21d98b = _0x45c51f || window.NebulaSettings.get("engine");
    if (_0x46eef4 === _0x2d7ddc.url && _0x21d98b === _0x2d7ddc.engine && Date.now() - _0x2d7ddc.time < 1500) {
      return;
    }
    _0x2d7ddc = {
      url: _0x46eef4,
      engine: _0x21d98b,
      time: Date.now()
    };
    window.NebulaTabs.create(_0x46eef4, _0x21d98b);
    _0x481711();
  }
  function _0x481711() {
    document.getElementById("app").classList.add("browsing");
    const _0xd8277a = window.NebulaTabs.active();
    document.querySelectorAll(".frame-wrap").forEach(_0x5279bf => _0x5279bf.classList.toggle("active", !!_0xd8277a && _0x5279bf.id === _0xd8277a.id));
  }
  function _0xcf2d70() {
    document.getElementById("app").classList.remove("browsing");
    document.querySelectorAll(".frame-wrap").forEach(_0x3dc929 => _0x3dc929.classList.remove("active"));
  }
  function _0x2defc0() {
    _0xcf2d70();
    _0x1dbe29("home");
  }
  const _0x4afe97 = {
    home: "start.html",
    games: "library.html",
    ai: "learning-assistant.html",
    music: "audio-library.html",
    movies: "course-catalog.html",
    "cloud-gaming": "remote-study.html",
    vms: "virtual-lab.html",
    roblox: "roblox.html",
    linkgen: "linkgen.html",
    chat: "chat.html",
    account: "profile.html",
    settings: "preferences.html"
  };
  const _0x2251bf = new Map();
  function _0x1d037c(_0x34c5c7) {
    const _0x129fa0 = _0x4afe97[_0x34c5c7];
    const _0x1c8823 = document.getElementById("viewstack");
    if (!_0x129fa0 || !_0x1c8823) {
      return null;
    }
    let _0x4527bd = _0x2251bf.get(_0x34c5c7);
    if (!_0x4527bd) {
      _0x4527bd = document.createElement("iframe");
      _0x4527bd.className = "section-page";
      _0x4527bd.title = _0x34c5c7 === "games" ? "Books" : _0x34c5c7 === "movies" ? "Shows" : _0x34c5c7 === "cloud-gaming" ? "Cloud Books" : _0x34c5c7;
      _0x4527bd.allow = "autoplay; fullscreen; clipboard-read; clipboard-write; gamepad; microphone; camera; encrypted-media";
      _0x4527bd.allowFullscreen = true;
      _0x4527bd.src = "/pages/" + _0x129fa0;
      _0x4527bd.addEventListener("load", () => _0x4527bd.classList.add("loaded"), {
        once: true
      });
      _0x2251bf.set(_0x34c5c7, _0x4527bd);
      _0x1c8823.appendChild(_0x4527bd);
    }
    return _0x4527bd;
  }
  function _0x7df0fa(_0x486c57) {
    const _0x3d7c08 = _0x1d037c(_0x486c57);
    if (!_0x3d7c08) {
      return;
    }
    for (const [_0x2e5cd7, _0x347c74] of _0x2251bf) {
      _0x347c74.classList.toggle("active", _0x2e5cd7 === _0x486c57);
    }
    if (_0x486c57 === "chat") {
      _0x3d7c08.contentWindow.postMessage({
        alasis: "view-active"
      }, "*");
    }
  }
  function _0x1dbe29(_0x5da173) {
    if (!_0x4afe97[_0x5da173]) {
      return;
    }
    _0xcf2d70();
    if (location.hash) {
      window.history.replaceState(null, "", location.pathname + location.search);
    }
    document.querySelectorAll(".nav-item").forEach(_0x1771db => _0x1771db.classList.toggle("active", _0x1771db.dataset.view === _0x5da173));
    _0x7df0fa(_0x5da173);
  }
  addEventListener("message", _0x47bc50 => {
    const _0x4b7e13 = [..._0x2251bf].find(([, _0x13c31a]) => _0x13c31a.contentWindow === _0x47bc50.source)?.[0];
    if (!_0x4b7e13) {
      return;
    }
    const _0x219210 = _0x47bc50.data || {};
    if (_0x219210.alasis === "open") {
      _0x4fad94(_0x219210.url, _0x219210.engine);
    }
    if (_0x219210.alasis === "navigate" && _0x4afe97[_0x219210.view]) {
      _0x1dbe29(_0x219210.view);
    }
    if (_0x219210.alasis === "engine") {
      _0x4e9495(_0x219210.engine);
    }
    if (_0x219210.alasis === "alternate-launch" && _0x219210.url && ["about", "blob"].includes(_0x219210.mode)) {
      window.AlasisAlternateLaunch?.open(_0x219210.url, _0x219210.mode);
    }
    if (_0x219210.alasis === "media-source") {
      const _0x45038f = _0x2251bf.get(_0x4b7e13);
      window.AlasisMediaControls?.setSource({
        ..._0x219210,
        onToggle: () => _0x45038f.contentWindow.postMessage({
          alasis: "media-action",
          key: _0x219210.key,
          action: "toggle"
        }, "*"),
        onPrevious: () => _0x45038f.contentWindow.postMessage({
          alasis: "media-action",
          key: _0x219210.key,
          action: "previous"
        }, "*"),
        onNext: () => _0x45038f.contentWindow.postMessage({
          alasis: "media-action",
          key: _0x219210.key,
          action: "next"
        }, "*")
      });
    }
    if (_0x219210.alasis === "media-clear") {
      window.AlasisMediaControls?.clear(_0x219210.key || undefined);
    }
  });
  addEventListener("storage", _0x5da1fc => {
    if (_0x5da1fc.key !== "nebula-settings" || !_0x5da1fc.newValue || !window.NebulaSettings) {
      return;
    }
    try {
      for (const [_0x22a9e3, _0x4f3d6c] of Object.entries(JSON.parse(_0x5da1fc.newValue))) {
        if (window.NebulaSettings.get(_0x22a9e3) !== _0x4f3d6c) {
          window.NebulaSettings.set(_0x22a9e3, _0x4f3d6c);
        }
      }
    } catch {}
  });
  function _0xd923e0(_0x10cff2) {
    const _0x3539c3 = _0x4c69e7("omnibox");
    _0x3539c3.value = _0x10cff2;
  }
  function _0x2bb885() {
    document.querySelectorAll(".pill[data-engine]").forEach(_0x4bbc06 => {
      const _0x473ff6 = {
        "engine-b": "uv",
        "engine-c": "scramjet"
      };
      _0x4bbc06.onclick = () => _0x4e9495(_0x473ff6[_0x4bbc06.dataset.engine] || _0x4bbc06.dataset.engine);
    });
    _0x414989();
    document.querySelectorAll(".nav-item").forEach(_0x29d3ba => {
      _0x29d3ba.onclick = () => _0x1dbe29(_0x29d3ba.dataset.view);
    });
    const _0x436ddd = _0x4c69e7("omnibox");
    _0x436ddd.addEventListener("keydown", _0x4f7ec0 => {
      if (_0x4f7ec0.key === "Enter") {
        const _0x3b4d32 = _0xde119(_0x436ddd.value);
        const _0x45c7c5 = window.NebulaTabs.active();
        if (_0x3b4d32 && _0x45c7c5) {
          window.NebulaTabs.navigate(_0x45c7c5, _0x3b4d32);
        } else if (_0x3b4d32) {
          _0x4fad94(_0x3b4d32);
        }
        _0x436ddd.blur();
      }
    });
    const _0x597940 = _0x4c69e7("btn-vpn");
    if (_0x597940) {
      _0x597940.onclick = () => {
        const _0x5cc0c5 = _0x597940.getAttribute("aria-pressed") !== "true";
        _0x597940.setAttribute("aria-pressed", String(_0x5cc0c5));
        _0x597940.title = _0x5cc0c5 ? "VPN on (not connected yet)" : "VPN off";
      };
    }
    _0x4c69e7("btn-home").onclick = () => _0x1dbe29("home");
    _0x4c69e7("btn-fullscreen").onclick = _0x21b146;
    _0x4c69e7("btn-reload").onclick = () => {
      const _0x223de8 = window.NebulaTabs.active();
      if (_0x223de8) {
        window.NebulaTabs.navigate(_0x223de8, _0x223de8.url, _0x223de8.engine);
      }
    };
    _0x4c69e7("btn-back").onclick = () => {
      const _0xd4d3c4 = window.NebulaTabs.active();
      _0xd4d3c4?.iframe.contentWindow.history.back();
    };
    _0x4c69e7("btn-forward").onclick = () => {
      const _0x31c78e = window.NebulaTabs.active();
      _0x31c78e?.iframe.contentWindow.history.forward();
    };
    _0x4c69e7("btn-settings").onclick = () => _0x1dbe29("settings");
    const _0x3536b3 = () => {
      const _0x1700fd = location.hash.replace("#", "");
      if (_0x1700fd && _0x4afe97[_0x1700fd]) {
        _0x1dbe29(_0x1700fd);
      }
    };
    _0x3536b3();
    if (!location.hash) {
      _0x1dbe29("home");
    }
    addEventListener("hashchange", _0x3536b3);
  }
  function _0x4e9495(_0x8389f) {
    window.NebulaSettings.set("engine", _0x8389f);
    _0x414989();
    _0x3ef55e("Engine: " + window.NebulaSettings.ENGINE_NAMES[_0x8389f]);
  }
  function _0x414989() {
    const _0x2a0690 = window.NebulaSettings.get("engine");
    const _0x7fcfa1 = {
      "engine-b": "uv",
      "engine-c": "scramjet"
    };
    document.querySelectorAll(".pill[data-engine]").forEach(_0x3e3072 => _0x3e3072.classList.toggle("active", (_0x7fcfa1[_0x3e3072.dataset.engine] || _0x3e3072.dataset.engine) === _0x2a0690));
  }
  async function _0x21b146() {
    const _0x3fd8ba = window.NebulaTabs.active();
    const _0x4492ad = _0x3fd8ba?.iframe || document.documentElement;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await _0x4492ad.requestFullscreen();
      }
    } catch (_0x4b16e8) {
      _0x3ef55e("Fullscreen is unavailable here.");
    }
  }
  function _0x3ef55e(_0x43dde5) {
    const _0x11849d = _0x4c69e7("toasts");
    const _0x1c565d = document.createElement("div");
    _0x1c565d.className = "toast";
    _0x1c565d.textContent = _0x43dde5;
    _0x11849d.appendChild(_0x1c565d);
    setTimeout(() => _0x1c565d.remove(), 2600);
  }
  const _0x43e452 = {
    init: _0x2bb885,
    open: _0x4fad94,
    goHome: _0x2defc0,
    switchView: _0x1dbe29,
    setOmnibox: _0xd923e0,
    setEngine: _0x4e9495,
    enterBrowsing: _0x481711,
    toast: _0x3ef55e
  };
  return _0x43e452;
})();