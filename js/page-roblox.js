(() => {
  const _0x165200 = _0x5f3db5 => {
    const _0xf0642b = Number(_0x5f3db5) || 0;
    if (_0xf0642b >= 1000000000) {
      return (_0xf0642b / 1000000000).toFixed(1).replace(/\\.0$/, "") + "B";
    }
    if (_0xf0642b >= 1000000) {
      return (_0xf0642b / 1000000).toFixed(1).replace(/\\.0$/, "") + "M";
    }
    if (_0xf0642b >= 1000) {
      return (_0xf0642b / 1000).toFixed(1).replace(/\\.0$/, "") + "K";
    }
    return String(_0xf0642b);
  };
  window.AlasisPageRuntime.mount({
    markup: "\n      <section class=\"view active roblox-view\">\n        <header class=\"roblox-heading\">\n          <div class=\"roblox-brand\"><img src=\"/img/icons/roblox.svg\" alt=\"\" aria-hidden=\"true\"><div><h2>Roblox</h2><span>Discover experiences and creators</span></div></div>\n          <a class=\"roblox-open-site\" href=\"https://www.roblox.com/\" target=\"_blank\" rel=\"noopener noreferrer\">Roblox.com ↗</a>\n        </header>\n        <nav class=\"roblox-tabs\" aria-label=\"Roblox search type\">\n          <button type=\"button\" class=\"active\" data-roblox-mode=\"games\">Experiences</button>\n          <button type=\"button\" data-roblox-mode=\"people\">People</button>\n          <button type=\"button\" data-roblox-mode=\"play\">Play</button>\n        </nav>\n        <form class=\"roblox-search\" id=\"roblox-search-form\" role=\"search\">\n          <input id=\"roblox-search-input\" type=\"search\" maxlength=\"80\" autocomplete=\"off\" placeholder=\"Search experiences\" aria-label=\"Search Roblox\">\n          <button type=\"submit\" id=\"roblox-search-button\" aria-label=\"Search\"><i data-lucide=\"search\"></i></button>\n        </form>\n        <div class=\"roblox-play-panel\" id=\"roblox-play-panel\" hidden>\n          <form class=\"roblox-play-form\" id=\"roblox-play-form\">\n            <label for=\"roblox-place-id\">Experience place ID</label>\n            <div><input id=\"roblox-place-id\" inputmode=\"numeric\" autocomplete=\"off\" maxlength=\"20\" placeholder=\"Enter a Roblox place ID\"><button type=\"submit\" id=\"roblox-play-button\">Launch</button></div>\n          </form>\n          <p class=\"roblox-play-status\" id=\"roblox-play-status\" role=\"status\">Official Roblox pages open inside Alasis. Gameplay availability is controlled by Roblox.</p>\n        </div>\n        <div class=\"roblox-results-meta\" id=\"roblox-results-meta\" aria-live=\"polite\">Search Roblox experiences by name or keyword.</div>\n        <div class=\"roblox-results\" id=\"roblox-results\">\n          <div class=\"roblox-empty\">Search for games, experiences, or Roblox users.</div>\n        </div>\n      </section>",
    init: () => {
      const _0x499f90 = document.getElementById("roblox-search-form");
      const _0x1e413c = document.getElementById("roblox-search-input");
      const _0x505693 = document.getElementById("roblox-search-button");
      const _0x1cf17c = document.getElementById("roblox-results");
      const _0x1b36a3 = document.getElementById("roblox-results-meta");
      const _0x5b8196 = [...document.querySelectorAll("[data-roblox-mode]")];
      const _0x57cfe5 = document.getElementById("roblox-play-panel");
      const _0x287f85 = document.getElementById("roblox-play-form");
      const _0x440561 = document.getElementById("roblox-place-id");
      const _0x39c6f9 = document.getElementById("roblox-play-status");
      const _0x3b877e = document.getElementById("roblox-play-button");
      const _0x71acec = _0x17cd38 => {
        if (window.AlasisPage?.open) {
          window.AlasisPage.open(_0x17cd38, "scramjet");
        } else {
          window.open(_0x17cd38, "_blank", "noopener,noreferrer");
        }
      };
      const _0x23fa98 = document.querySelector(".roblox-open-site");
      _0x23fa98?.addEventListener("click", _0x5e0958 => {
        _0x5e0958.preventDefault();
        _0x71acec(_0x23fa98.href);
      });
      _0x1cf17c.addEventListener("click", _0x760164 => {
        const _0x3d8126 = _0x760164.target.closest("a.roblox-game-link, a.roblox-person");
        if (!_0x3d8126) {
          return;
        }
        _0x760164.preventDefault();
        _0x71acec(_0x3d8126.href);
      });
      let _0x1a07ed = "games";
      let _0x35ec7b = 0;
      const _0x1564ce = _0x5a133e => {
        const _0x2afeb8 = document.createElement("div");
        _0x2afeb8.className = "roblox-empty";
        _0x2afeb8.textContent = _0x5a133e;
        _0x1cf17c.replaceChildren(_0x2afeb8);
      };
      const _0x3f553f = _0x333d05 => {
        if (!_0x333d05.length) {
          return _0x1564ce("No experiences found. Try a different search.");
        }
        const _0x549e61 = document.createDocumentFragment();
        for (const _0x54fa91 of _0x333d05) {
          const _0x30d5f6 = document.createElement("article");
          _0x30d5f6.className = "roblox-game";
          const _0x2645c8 = document.createElement("a");
          _0x2645c8.className = "roblox-game-link";
          _0x2645c8.href = "https://www.roblox.com/games/" + encodeURIComponent(String(_0x54fa91.placeId));
          _0x2645c8.target = "_blank";
          _0x2645c8.rel = "noopener noreferrer";
          _0x2645c8.setAttribute("aria-label", "Open " + _0x54fa91.name + " on Roblox");
          const _0x13ecd6 = document.createElement("div");
          _0x13ecd6.className = "roblox-thumbnail";
          if (_0x54fa91.icon) {
            const _0x5cb79d = document.createElement("img");
            _0x5cb79d.src = _0x54fa91.icon;
            _0x5cb79d.alt = "";
            _0x5cb79d.loading = "lazy";
            _0x5cb79d.referrerPolicy = "no-referrer";
            _0x13ecd6.append(_0x5cb79d);
          } else {
            _0x13ecd6.textContent = "ROBLOX";
          }
          const _0xf5cde1 = document.createElement("div");
          _0xf5cde1.className = "roblox-game-details";
          const _0x261337 = document.createElement("h3");
          _0x261337.textContent = _0x54fa91.name;
          const _0x5e9f3b = document.createElement("p");
          _0x5e9f3b.className = "roblox-creator";
          _0x5e9f3b.textContent = "By " + _0x54fa91.creator;
          const _0x36bd05 = document.createElement("p");
          _0x36bd05.className = "roblox-stats";
          _0x36bd05.textContent = _0x165200(_0x54fa91.playing) + " playing · " + _0x165200(_0x54fa91.visits) + " visits";
          _0xf5cde1.append(_0x261337, _0x5e9f3b, _0x36bd05);
          if (_0x54fa91.description) {
            const _0x1c4071 = document.createElement("p");
            _0x1c4071.className = "roblox-description";
            _0x1c4071.textContent = _0x54fa91.description;
            _0xf5cde1.append(_0x1c4071);
          }
          _0x2645c8.append(_0x13ecd6, _0xf5cde1);
          _0x30d5f6.append(_0x2645c8);
          _0x549e61.append(_0x30d5f6);
        }
        _0x1cf17c.replaceChildren(_0x549e61);
      };
      const _0x172480 = _0x4f26cf => {
        if (!_0x4f26cf.length) {
          return _0x1564ce("No Roblox users found. Try another username or display name.");
        }
        const _0x26e783 = document.createDocumentFragment();
        for (const _0x406ce1 of _0x4f26cf) {
          const _0x5b2201 = document.createElement("a");
          _0x5b2201.className = "roblox-person";
          _0x5b2201.href = "https://www.roblox.com/users/" + encodeURIComponent(String(_0x406ce1.id)) + "/profile";
          _0x5b2201.target = "_blank";
          _0x5b2201.rel = "noopener noreferrer";
          const _0x78cab7 = document.createElement("div");
          _0x78cab7.className = "roblox-avatar";
          if (_0x406ce1.avatar) {
            const _0x165f6f = document.createElement("img");
            _0x165f6f.src = _0x406ce1.avatar;
            _0x165f6f.alt = "";
            _0x165f6f.loading = "lazy";
            _0x78cab7.append(_0x165f6f);
          } else {
            _0x78cab7.textContent = "R";
          }
          const _0x34cff9 = document.createElement("span");
          _0x34cff9.className = "roblox-person-details";
          const _0x45bbfa = document.createElement("strong");
          _0x45bbfa.textContent = _0x406ce1.displayName;
          const _0x4faa1d = document.createElement("small");
          _0x4faa1d.textContent = "@" + _0x406ce1.name;
          _0x34cff9.append(_0x45bbfa, _0x4faa1d);
          if (_0x406ce1.hasVerifiedBadge) {
            const _0x1e896a = document.createElement("span");
            _0x1e896a.className = "roblox-verified";
            _0x1e896a.textContent = "Verified";
            _0x34cff9.append(_0x1e896a);
          }
          _0x5b2201.append(_0x78cab7, _0x34cff9);
          _0x26e783.append(_0x5b2201);
        }
        _0x1cf17c.replaceChildren(_0x26e783);
      };
      _0x5b8196.forEach(_0x38157c => _0x38157c.addEventListener("click", () => {
        _0x1a07ed = _0x38157c.dataset.robloxMode;
        _0x5b8196.forEach(_0x4cc7b3 => _0x4cc7b3.classList.toggle("active", _0x4cc7b3 === _0x38157c));
        const _0x3f4abd = _0x1a07ed === "play";
        _0x499f90.hidden = _0x3f4abd;
        _0x1b36a3.hidden = _0x3f4abd;
        _0x1cf17c.hidden = _0x3f4abd;
        _0x57cfe5.hidden = !_0x3f4abd;
        if (_0x3f4abd) {
          _0x440561.focus();
          return;
        }
        _0x1e413c.placeholder = _0x1a07ed === "games" ? "Search experiences" : "Search Roblox users";
        _0x1e413c.setAttribute("aria-label", _0x1e413c.placeholder);
        _0x1b36a3.textContent = _0x1a07ed === "games" ? "Search Roblox experiences by name or keyword." : "Find Roblox users by username or display name.";
        _0x1564ce(_0x1a07ed === "games" ? "Search for games and experiences." : "Search for Roblox creators and players.");
        _0x1e413c.focus();
      }));
      _0x3b877e.disabled = false;
      _0x39c6f9.textContent = "Enter a place ID to open its official Roblox experience page. Most players will launch the installed Roblox app; browser play is currently limited to eligible creators and testers.";
      _0x287f85.addEventListener("submit", _0x4e7e27 => {
        _0x4e7e27.preventDefault();
        const _0x3af309 = _0x440561.value.trim();
        if (!/^\d{1,20}$/.test(_0x3af309)) {
          _0x39c6f9.textContent = "Enter a valid numeric Roblox place ID.";
          _0x440561.focus();
          return;
        }
        const _0x22d8f7 = "https://www.roblox.com/games/" + encodeURIComponent(_0x3af309);
        _0x71acec(_0x22d8f7);
        _0x39c6f9.textContent = "Opening the official Roblox experience page inside Alasis. Whether browser gameplay is available is decided by Roblox.";
      });
      _0x499f90.addEventListener("submit", async _0x5e132f => {
        _0x5e132f.preventDefault();
        const _0x572409 = _0x1e413c.value.trim();
        if (_0x572409.length < 2) {
          _0x1b36a3.textContent = "Enter at least two characters.";
          _0x1e413c.focus();
          return;
        }
        const _0x58b597 = ++_0x35ec7b;
        _0x505693.disabled = true;
        _0x505693.setAttribute("aria-busy", "true");
        _0x1b36a3.textContent = _0x1a07ed === "games" ? "Searching experiences…" : "Searching users…";
        _0x1564ce("Loading results…");
        try {
          const _0xbafe49 = _0x1a07ed === "games" ? "/api/roblox/search" : "/api/roblox/users";
          const _0x2839af = await fetch(_0xbafe49 + "?q=" + encodeURIComponent(_0x572409), {
            headers: {
              accept: "application/json"
            },
            cache: "no-store"
          });
          const _0x475afb = await _0x2839af.json().catch(() => ({}));
          if (!_0x2839af.ok) {
            throw new Error(_0x475afb.error || "Search failed (" + _0x2839af.status + ").");
          }
          if (_0x58b597 !== _0x35ec7b) {
            return;
          }
          const _0x2ed691 = Array.isArray(_0x475afb.results) ? _0x475afb.results : [];
          if (_0x1a07ed === "games") {
            _0x3f553f(_0x2ed691);
          } else {
            _0x172480(_0x2ed691);
          }
          _0x1b36a3.textContent = _0x2ed691.length + (_0x2ed691.length === 1 ? " result" : " results") + " for “" + _0x572409 + "”";
        } catch (_0x4beb12) {
          if (_0x58b597 === _0x35ec7b) {
            _0x1564ce(_0x4beb12.message || "Roblox search is unavailable. Try again.");
            _0x1b36a3.textContent = "Search unavailable";
          }
        } finally {
          if (_0x58b597 === _0x35ec7b) {
            _0x505693.disabled = false;
            _0x505693.removeAttribute("aria-busy");
          }
        }
      });
    }
  });
})();