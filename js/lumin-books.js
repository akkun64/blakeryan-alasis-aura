(() => {
  const _0x5303f4 = "/api/games";
  const _0x2f7cb1 = 48;
  const _0x133529 = /(?:^|[^a-z0-9])(?:gun|rifle|shotgun|sniper|pistol|revolver|knife|sword|weapon|roulette|blackjack|casino|poker|slots|betting)(?:$|[^a-z0-9])/i;
  function _0x18d735(_0x1cf070) {
    if (!_0x1cf070 || !_0x1cf070.startsWith("http://") && !_0x1cf070.startsWith("https://")) {
      return _0x1cf070 || "";
    }
    return "/vanillia?url=" + encodeURIComponent(_0x1cf070);
  }
  const _0x14c8b2 = {
    key: "luminsdk",
    label: "LuminSDK",
    scriptUrl: "https://cdn.jsdelivr.net/gh/luminsdk/script@latest/lumin.min.js",
    pageLimit: 200,
    maxPages: 10,
    ready: null,
    imageCache: new Map(),
    connect() {
      if (!this.ready) {
        const _0x534772 = {
          headless: true
        };
        this.ready = new Promise((_0x537fc5, _0xcf0f83) => {
          if (window.Lumin?.init) {
            return _0x537fc5(window.Lumin);
          }
          const _0x59662f = document.createElement("script");
          _0x59662f.src = this.scriptUrl;
          _0x59662f.crossOrigin = "anonymous";
          _0x59662f.onload = () => window.Lumin?.init ? _0x537fc5(window.Lumin) : _0xcf0f83(new Error("LuminSDK loaded without exposing its API."));
          _0x59662f.onerror = () => _0xcf0f83(new Error("The LuminSDK script could not be downloaded."));
          document.head.appendChild(_0x59662f);
        }).then(_0x2b31bd => Promise.resolve(_0x2b31bd.init(_0x534772)).then(() => _0x2b31bd));
        this.ready.catch(() => {
          this.ready = null;
        });
      }
      return this.ready;
    },
    image(_0x32bdfe) {
      if (!this.imageCache.has(_0x32bdfe)) {
        const _0x250495 = this.connect().then(_0x15391e => _0x15391e.getImageUrl(_0x32bdfe)).then(_0xfa9ae9 => /^https?:/i.test(_0xfa9ae9 || "") ? _0x18d735(_0xfa9ae9) : _0xfa9ae9 || "").catch(() => "");
        this.imageCache.set(_0x32bdfe, _0x250495);
      }
      return this.imageCache.get(_0x32bdfe);
    },
    async load() {
      const _0x1ef3ec = await this.connect();
      const _0xf70552 = [];
      let _0x52ea44 = 1;
      let _0x850161 = 1;
      while (_0x52ea44 <= _0x850161 && _0x52ea44 <= this.maxPages) {
        const _0x59883a = {
          page: _0x52ea44,
          limit: this.pageLimit
        };
        const _0x25f9e2 = await _0x1ef3ec.getGames(_0x59883a);
        const _0x1f04f = Array.isArray(_0x25f9e2?.games) ? _0x25f9e2.games : [];
        if (!_0x1f04f.length) {
          break;
        }
        _0xf70552.push(..._0x1f04f);
        _0x850161 = Math.max(1, Number(_0x25f9e2?.pages) || 1);
        _0x52ea44++;
      }
      if (!_0xf70552.length) {
        throw new Error("LuminSDK returned an empty catalog.");
      }
      const _0x101fb0 = new Set();
      return _0xf70552.filter(_0x423928 => _0x423928?.id && _0x423928?.name && !_0x133529.test(_0x423928.name)).map(_0x3549ff => {
        const _0x1c766 = this.key + ":" + _0x3549ff.id;
        if (_0x101fb0.has(_0x1c766)) {
          return null;
        }
        _0x101fb0.add(_0x1c766);
        const _0x256e66 = _0x3549ff.image_token || _0x3549ff.imageToken || "";
        return {
          id: _0x1c766,
          name: _0x3549ff.name,
          source: this.key,
          category: _0x3549ff.category || _0x3549ff.genre || "Game",
          searchName: [_0x3549ff.name, _0x3549ff.category || "", _0x3549ff.genre || ""].join(" "),
          image: "",
          url: "",
          resolveImage: _0x256e66 ? () => this.image(_0x256e66) : null,
          resolveUrl: async () => {
            const _0x377cd3 = await _0x1ef3ec.getGameUrl(String(_0x3549ff.id));
            const _0x85277a = typeof _0x377cd3 === "string" ? _0x377cd3 : _0x377cd3?.url;
            if (!_0x85277a) {
              throw new Error("LuminSDK did not return a playable URL.");
            }
            if (/^https?:/i.test(_0x85277a)) {
              return _0x18d735(_0x85277a);
            } else {
              return _0x85277a;
            }
          }
        };
      }).filter(Boolean);
    }
  };
  let _0x5e0ad1 = [];
  let _0x57e3d3 = 0;
  let _0x25bd14 = null;
  let _0x12b8f1 = null;
  let _0x12437c = {
    source: "all",
    query: "",
    page: 1
  };
  let _0x56cf3d = {
    games: [],
    page: 1,
    pages: 1,
    total: 0
  };
  let _0x3bd2be = 0;
  let _0x302f80 = 0;
  let _0x5ac50d = 0;
  const _0x4daaef = _0x61a7a2 => document.getElementById(_0x61a7a2);
  function _0x52fb65(_0x16ed9b, _0x172aa2 = false) {
    const _0x5878ae = _0x4daaef("games-status");
    if (!_0x5878ae) {
      return;
    }
    _0x5878ae.hidden = !_0x16ed9b;
    _0x5878ae.textContent = _0x16ed9b || "";
    _0x5878ae.classList.toggle("is-error", _0x172aa2);
  }
  function _0x11fa1d() {
    let _0x18b00e = _0x4daaef("alasis-game-player");
    if (_0x18b00e) {
      return _0x18b00e;
    }
    _0x18b00e = document.createElement("section");
    _0x18b00e.id = "alasis-game-player";
    _0x18b00e.className = "alasis-game-player";
    _0x18b00e.setAttribute("role", "dialog");
    _0x18b00e.setAttribute("aria-modal", "true");
    _0x18b00e.setAttribute("aria-label", "Game player");
    _0x18b00e.hidden = true;
    const _0x31b1d8 = document.createElement("div");
    _0x31b1d8.className = "alasis-game-player-bar";
    const _0x4e373d = document.createElement("strong");
    _0x4e373d.id = "alasis-game-player-title";
    const _0x53f91b = document.createElement("div");
    _0x53f91b.className = "alasis-game-player-controls";
    const _0x100220 = document.createElement("button");
    _0x100220.type = "button";
    _0x100220.className = "alasis-game-player-fullscreen";
    _0x100220.textContent = "Fullscreen";
    _0x100220.addEventListener("click", _0x467601);
    document.addEventListener("fullscreenchange", () => {
      if (_0x100220.isConnected) {
        _0x100220.textContent = document.fullscreenElement === _0x18b00e ? "Exit fullscreen" : "Fullscreen";
      }
    });
    const _0x29b0d2 = document.createElement("button");
    _0x29b0d2.type = "button";
    _0x29b0d2.className = "alasis-game-player-close";
    _0x29b0d2.textContent = "Close";
    _0x29b0d2.addEventListener("click", _0x54bc97);
    _0x53f91b.append(_0x100220, _0x29b0d2);
    _0x31b1d8.append(_0x4e373d, _0x53f91b);
    const _0x15ffea = document.createElement("iframe");
    _0x15ffea.id = "alasis-game-player-frame";
    _0x15ffea.className = "alasis-game-player-frame";
    _0x15ffea.title = "Game";
    _0x15ffea.allow = "autoplay; fullscreen; pointer-lock; gamepad";
    _0x15ffea.allowFullscreen = true;
    _0x15ffea.referrerPolicy = "no-referrer";
    _0x18b00e.append(_0x31b1d8, _0x15ffea);
    document.body.appendChild(_0x18b00e);
    _0x18b00e.addEventListener("click", _0x2028ff => {
      if (_0x2028ff.target === _0x18b00e) {
        _0x54bc97();
      }
    });
    return _0x18b00e;
  }
  function _0x467601() {
    const _0x37ea79 = _0x4daaef("alasis-game-player");
    if (!_0x37ea79) {
      return;
    }
    const _0x14e55f = document.fullscreenElement === _0x37ea79 ? document.exitFullscreen?.() : _0x37ea79.requestFullscreen?.();
    Promise.resolve(_0x14e55f).catch(_0x426fe1 => console.warn("[Alasis games] Fullscreen unavailable:", _0x426fe1));
  }
  function _0x54bc97() {
    const _0x59401a = _0x4daaef("alasis-game-player");
    if (document.fullscreenElement === _0x59401a) {
      document.exitFullscreen?.().catch?.(() => {});
    }
    _0x5ac50d++;
    const _0x534c5b = _0x4daaef("alasis-game-player-frame");
    if (_0x534c5b) {
      _0x534c5b.removeAttribute("src");
    }
    if (_0x59401a) {
      _0x59401a.hidden = true;
    }
    document.removeEventListener("keydown", _0x52f2f0);
  }
  function _0x52f2f0(_0x5b12d0) {
    if (_0x5b12d0.key === "Escape" && document.fullscreenElement !== _0x4daaef("alasis-game-player")) {
      _0x54bc97();
    }
  }
  function _0x19c7de(_0x4f5245) {
    const _0x55b264 = _0x11fa1d();
    const _0x4376b4 = _0x4daaef("alasis-game-player-frame");
    _0x4daaef("alasis-game-player-title").textContent = _0x4f5245.name;
    _0x55b264.hidden = false;
    _0x4376b4.removeAttribute("src");
    document.addEventListener("keydown", _0x52f2f0);
    return ++_0x5ac50d;
  }
  async function _0x5ae823(_0x1364f9) {
    const _0x33a966 = _0x19c7de(_0x1364f9);
    const _0x57fc7c = _0x4daaef("alasis-game-player-frame");
    if (!_0x57fc7c) {
      return;
    }
    if (typeof _0x1364f9.resolveUrl !== "function") {
      _0x57fc7c.src = _0x1364f9.url;
      return;
    }
    try {
      const _0x107345 = await _0x1364f9.resolveUrl();
      if (_0x33a966 !== _0x5ac50d) {
        return;
      }
      _0x57fc7c.src = _0x107345;
    } catch (_0x3c8dec) {
      console.error("Could not start " + _0x1364f9.name + ":", _0x3c8dec);
      if (_0x33a966 !== _0x5ac50d) {
        return;
      }
      const _0x32548c = _0x4daaef("alasis-game-player-title");
      if (_0x32548c) {
        _0x32548c.textContent = _0x1364f9.name + " — unavailable";
      }
    }
  }
  function _0x5abb73(_0x12952d) {
    if (typeof _0x12952d.resolveUrl === "function") {
      return _0x12952d;
    }
    return {
      ..._0x12952d,
      image: _0x12952d.image ? _0x18d735(_0x12952d.image) : "",
      url: "/vanillia?url=" + encodeURIComponent(_0x12952d.url)
    };
  }
  function _0x15a101() {
    const _0x36d234 = _0x4daaef("games-grid");
    if (!_0x36d234) {
      return;
    }
    _0x36d234.replaceChildren();
    _0x56cf3d.games.map(_0x5abb73).forEach(_0x2ba74b => {
      const _0x2a991a = document.createElement("button");
      _0x2a991a.type = "button";
      _0x2a991a.className = "alasis-game-card";
      _0x2a991a.setAttribute("aria-label", "Play " + _0x2ba74b.name);
      const _0x21a47c = document.createElement("div");
      _0x21a47c.className = "alasis-game-art";
      const _0x40f7e3 = document.createElement("span");
      _0x40f7e3.className = "alasis-game-art-fallback";
      _0x40f7e3.textContent = (_0x2ba74b.name || "?").slice(0, 1).toUpperCase();
      _0x21a47c.appendChild(_0x40f7e3);
      let _0x5ce1f9 = false;
      const _0x22064d = _0x2ac782 => {
        if (!_0x2ac782 || _0x5ce1f9) {
          return;
        }
        _0x5ce1f9 = true;
        const _0x22d991 = document.createElement("img");
        _0x22d991.src = _0x2ac782;
        _0x22d991.alt = "";
        _0x22d991.loading = "lazy";
        _0x22d991.referrerPolicy = "no-referrer";
        _0x22d991.onerror = () => {
          if (_0x22d991.parentNode === _0x21a47c) {
            _0x22d991.replaceWith(_0x40f7e3);
          }
        };
        _0x40f7e3.replaceWith(_0x22d991);
      };
      if (_0x2ba74b.image) {
        _0x22064d(_0x2ba74b.image);
      } else if (typeof _0x2ba74b.resolveImage === "function") {
        _0x2ba74b.resolveImage().then(_0x22064d).catch(() => {});
      }
      const _0x45cbf9 = document.createElement("div");
      _0x45cbf9.className = "alasis-game-details";
      const _0x2b2456 = document.createElement("span");
      _0x2b2456.className = "alasis-game-name";
      _0x2b2456.textContent = _0x2ba74b.name;
      const _0x42dd3e = document.createElement("span");
      _0x42dd3e.className = "alasis-game-category";
      _0x42dd3e.textContent = _0x2ba74b.category;
      _0x45cbf9.append(_0x2b2456, _0x42dd3e);
      _0x2a991a.append(_0x21a47c, _0x45cbf9);
      _0x2a991a.addEventListener("click", () => _0x5ae823(_0x2ba74b));
      _0x36d234.appendChild(_0x2a991a);
    });
    if (_0x56cf3d.games.length) {
      _0x52fb65("");
    } else if (_0x12437c.query) {
      _0x52fb65("No games match your search.");
    } else {
      _0x52fb65("No games are available in this library.");
    }
    const _0x2decea = _0x4daaef("games-pagination");
    _0x2decea?.replaceChildren();
    if (_0x56cf3d.pages > 1) {
      const _0xa60d4b = _0x1d8b0e => {
        _0x12437c.page = _0x1d8b0e;
        _0x1e8a5d();
      };
      const _0x41fe6f = document.createElement("button");
      _0x41fe6f.className = "games-page-button";
      _0x41fe6f.textContent = "Previous";
      _0x41fe6f.disabled = _0x56cf3d.page <= 1;
      _0x41fe6f.addEventListener("click", () => _0xa60d4b(_0x56cf3d.page - 1));
      const _0x1edc66 = document.createElement("span");
      _0x1edc66.className = "games-page-label";
      _0x1edc66.textContent = _0x56cf3d.page + " / " + _0x56cf3d.pages;
      const _0x257518 = document.createElement("button");
      _0x257518.className = "games-page-button";
      _0x257518.textContent = "Next";
      _0x257518.disabled = _0x56cf3d.page >= _0x56cf3d.pages;
      _0x257518.addEventListener("click", () => _0xa60d4b(_0x56cf3d.page + 1));
      _0x2decea?.append(_0x41fe6f, _0x1edc66, _0x257518);
    }
    const _0x39ea55 = _0x4daaef("games-count");
    if (_0x39ea55) {
      _0x39ea55.textContent = _0x56cf3d.total.toLocaleString() + " games";
    }
  }
  async function _0x24e164() {
    if (_0x25bd14) {
      return _0x25bd14;
    }
    if (!_0x12b8f1) {
      _0x12b8f1 = _0x14c8b2.load().then(_0x566e66 => {
        _0x25bd14 = _0x566e66;
        return _0x566e66;
      }).catch(_0x56a7be => {
        _0x12b8f1 = null;
        throw _0x56a7be;
      });
    }
    return _0x12b8f1;
  }
  async function _0x1e8a5d() {
    const _0x5c0505 = ++_0x3bd2be;
    _0x52fb65("Loading games…");
    _0x4daaef("games-pagination")?.replaceChildren();
    try {
      if (_0x12437c.source === _0x14c8b2.key) {
        const _0x5f074f = await _0x24e164();
        if (_0x5c0505 !== _0x3bd2be) {
          return;
        }
        const _0x5f3c55 = _0x12437c.query;
        const _0x16fe43 = _0x5f3c55 ? _0x5f074f.filter(_0x46ad58 => (_0x46ad58.name + " " + _0x46ad58.category + " " + _0x46ad58.searchName).toLowerCase().includes(_0x5f3c55)) : _0x5f074f;
        const _0x3a502a = Math.max(1, Math.ceil(_0x16fe43.length / _0x2f7cb1));
        const _0x470af4 = Math.min(_0x12437c.page, _0x3a502a);
        const _0x4ec230 = (_0x470af4 - 1) * _0x2f7cb1;
        _0x56cf3d = {
          games: _0x16fe43.slice(_0x4ec230, _0x4ec230 + _0x2f7cb1),
          page: _0x470af4,
          pages: _0x3a502a,
          total: _0x16fe43.length
        };
        _0x12437c.page = _0x470af4;
        _0x15a101();
        return;
      }
      const _0x5a9b64 = new URLSearchParams({
        source: _0x12437c.source,
        page: String(_0x12437c.page),
        limit: String(_0x2f7cb1)
      });
      if (_0x12437c.query) {
        _0x5a9b64.set("q", _0x12437c.query);
      }
      const _0x2ed19b = await fetch(_0x5303f4 + "?" + _0x5a9b64.toString(), {
        headers: {
          accept: "application/json"
        }
      });
      const _0x3b5702 = await _0x2ed19b.json().catch(() => ({}));
      if (!_0x2ed19b.ok) {
        throw new Error(_0x3b5702?.error || "The catalog returned " + _0x2ed19b.status + ".");
      }
      if (_0x5c0505 !== _0x3bd2be) {
        return;
      }
      _0x56cf3d = {
        games: Array.isArray(_0x3b5702.games) ? _0x3b5702.games : [],
        page: Number(_0x3b5702.page) || 1,
        pages: Number(_0x3b5702.pages) || 1,
        total: Number(_0x3b5702.total) || 0
      };
      _0x12437c.page = _0x56cf3d.page;
      _0x15a101();
    } catch (_0x67cbf) {
      if (_0x5c0505 !== _0x3bd2be) {
        return;
      }
      console.error("[Alasis games]", _0x67cbf);
      _0x56cf3d = {
        games: [],
        page: 1,
        pages: 1,
        total: 0
      };
      _0x15a101();
      _0x52fb65("Couldn't load games. " + (_0x67cbf?.message || "Please try again."), true);
    }
  }
  function _0x552f4a() {
    const _0x18bba5 = _0x4daaef("games-source-select");
    if (!_0x18bba5) {
      return;
    }
    const _0x559402 = [{
      value: "all",
      label: _0x57e3d3 ? "All libraries (" + _0x57e3d3.toLocaleString() + ")" : "All libraries"
    }];
    _0x5e0ad1.forEach(_0x207a1e => _0x559402.push({
      value: _0x207a1e.key,
      label: _0x207a1e.label + " (" + Number(_0x207a1e.count || 0).toLocaleString() + ")"
    }));
    const _0x34f3f5 = {
      value: _0x14c8b2.key,
      label: _0x14c8b2.label
    };
    _0x559402.push(_0x34f3f5);
    _0x18bba5.replaceChildren(..._0x559402.map(_0x58eef0 => {
      const _0x4a2551 = document.createElement("option");
      _0x4a2551.value = _0x58eef0.value;
      _0x4a2551.textContent = _0x58eef0.label;
      return _0x4a2551;
    }));
    _0x18bba5.value = _0x559402.some(_0x2fed90 => _0x2fed90.value === _0x12437c.source) ? _0x12437c.source : "all";
    _0x12437c.source = _0x18bba5.value;
  }
  async function _0x3ef648() {
    try {
      const _0x273a62 = await fetch(_0x5303f4 + "/sources", {
        headers: {
          accept: "application/json"
        }
      });
      const _0x22cc82 = await _0x273a62.json().catch(() => ({}));
      if (!_0x273a62.ok) {
        throw new Error(_0x22cc82?.error || "The library list returned " + _0x273a62.status + ".");
      }
      _0x5e0ad1 = Array.isArray(_0x22cc82.sources) ? _0x22cc82.sources : [];
      _0x57e3d3 = Number(_0x22cc82.count) || 0;
      _0x552f4a();
      await _0x1e8a5d();
    } catch (_0x15174f) {
      console.error("[Alasis games] Library list failed:", _0x15174f);
      _0x52fb65("Couldn't load the game libraries. " + (_0x15174f?.message || "Please try again."), true);
    }
  }
  function _0xbb969(_0x48d593) {
    _0x12437c.source = _0x48d593;
    _0x12437c.page = 1;
    const _0xa04662 = _0x4daaef("games-source-select");
    if (_0xa04662) {
      _0xa04662.value = _0x48d593;
    }
    _0x1e8a5d();
  }
  function _0x156612() {
    _0x552f4a();
    const _0x587da5 = _0x4daaef("games-source-select");
    _0x587da5?.addEventListener("change", () => _0xbb969(_0x587da5.value));
    const _0x573087 = _0x4daaef("games-search-input");
    _0x573087?.addEventListener("input", () => {
      clearTimeout(_0x302f80);
      _0x302f80 = setTimeout(() => {
        _0x12437c.query = _0x573087.value.trim();
        _0x12437c.page = 1;
        _0x1e8a5d();
      }, 220);
    });
    _0x3ef648();
  }
  const _0x4817d7 = {
    init: _0x156612,
    selectSource: _0xbb969,
    loadSource: _0xbb969
  };
  window.LuminBooks = _0x4817d7;
})();