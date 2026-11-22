window.AlasisMediaControls = (() => {
  const _0x10a2bb = _0x272182 => document.getElementById(_0x272182);
  const _0x3ab95f = window.matchMedia("(min-width: 1120px) and (min-height: 640px)");
  let _0x27e0cb = null;
  let _0x3df950 = null;
  const _0x2df975 = new WeakMap();
  function _0xa9720(_0x769658) {
    return window.NebulaIcons?.svg(_0x769658) || "";
  }
  function _0x583fbe() {
    const _0x955b68 = _0x10a2bb("media-controls");
    if (!_0x955b68) {
      return;
    }
    const _0x2b8cba = !!_0x27e0cb && _0x3ab95f.matches;
    _0x955b68.hidden = !_0x2b8cba;
    if (!_0x2b8cba) {
      return;
    }
    _0x10a2bb("media-title").textContent = _0x27e0cb.title || "Now playing";
    _0x10a2bb("media-subtitle").textContent = _0x27e0cb.subtitle || "";
    _0x10a2bb("media-subtitle").hidden = !_0x27e0cb.subtitle;
    const _0x104013 = _0x10a2bb("media-art");
    const _0x1204a9 = _0x10a2bb("media-art-fallback");
    if (_0x27e0cb.artwork) {
      if (_0x104013.src !== _0x27e0cb.artwork) {
        _0x104013.src = _0x27e0cb.artwork;
      }
      _0x104013.hidden = false;
      _0x1204a9.hidden = true;
    } else {
      _0x104013.removeAttribute("src");
      _0x104013.hidden = true;
      _0x1204a9.hidden = false;
    }
    const _0x5d2e81 = _0x10a2bb("media-toggle");
    _0x5d2e81.innerHTML = _0xa9720(_0x27e0cb.playing ? "pause" : "play");
    _0x5d2e81.setAttribute("aria-label", _0x27e0cb.playing ? "Pause" : "Play");
    _0x5d2e81.title = _0x27e0cb.playing ? "Pause" : "Play";
    const _0x3a50f7 = _0x10a2bb("media-prev");
    const _0x5e2cda = _0x10a2bb("media-next");
    _0x3a50f7.innerHTML = _0xa9720(_0x27e0cb.mode === "seek" ? "rewind" : "skip-back");
    _0x5e2cda.innerHTML = _0xa9720(_0x27e0cb.mode === "seek" ? "fast-forward" : "skip-forward");
    _0x3a50f7.setAttribute("aria-label", _0x27e0cb.mode === "seek" ? "Back 10 seconds" : "Previous track");
    _0x5e2cda.setAttribute("aria-label", _0x27e0cb.mode === "seek" ? "Forward 10 seconds" : "Next track");
    _0x3a50f7.title = _0x3a50f7.getAttribute("aria-label");
    _0x5e2cda.title = _0x5e2cda.getAttribute("aria-label");
  }
  function _0x279efa(_0x2da7d1) {
    if (!_0x2da7d1?.key) {
      return;
    }
    _0x27e0cb = _0x2da7d1;
    _0x583fbe();
  }
  function _0x343ebe(_0x57132e) {
    if (_0x57132e && _0x27e0cb?.key !== _0x57132e) {
      return;
    }
    _0x27e0cb = null;
    _0x3df950 = null;
    _0x583fbe();
  }
  function _0x3f7b17(_0x701389, _0x5d9134) {
    const _0x5957c1 = _0x5d9134.poster;
    if (_0x5957c1) {
      return _0x5957c1;
    }
    const _0x50b84f = _0x701389.querySelector("meta[property=\"og:image\"], meta[name=\"twitter:image\"]");
    if (_0x50b84f?.content) {
      try {
        return new URL(_0x50b84f.content, _0x701389.baseURI).href;
      } catch {}
    }
    const _0x57a58b = _0x701389.querySelector("link[rel~=\"icon\"], link[rel=\"apple-touch-icon\"]");
    if (_0x57a58b?.href) {
      return _0x57a58b.href;
    }
    return "";
  }
  function _0x3ed35a(_0x55cb85, _0x388e31) {
    const _0x4cd89b = _0x388e31.getAttribute("title") || _0x388e31.getAttribute("aria-label") || _0x55cb85.querySelector("meta[property=\"og:title\"]")?.content || _0x55cb85.title;
    if (_0x4cd89b?.trim()) {
      return _0x4cd89b.trim();
    }
    const _0x4b3d19 = _0x388e31.currentSrc || _0x388e31.src || _0x388e31.querySelector("source")?.src || "";
    try {
      const _0xfee847 = decodeURIComponent(new URL(_0x4b3d19).pathname.split("/").pop() || "");
      return _0xfee847.replace(/\.[a-z0-9]{2,5}$/i, "").replace(/[-_]+/g, " ") || "Media";
    } catch {
      return "Media";
    }
  }
  function _0x1b0932(_0x2c63ba, _0x473ff3, _0x584dfe) {
    if (_0x584dfe.dataset.alasisMediaBound) {
      return;
    }
    _0x584dfe.dataset.alasisMediaBound = "1";
    const _0x17daf5 = _0x3cef2f => {
      const _0x16740b = (() => {
        try {
          return new URL(_0x473ff3.location.href).hostname;
        } catch {
          return "Browser tab";
        }
      })();
      _0x3df950 = _0x584dfe;
      _0x279efa({
        key: "tab:" + _0x2c63ba.id,
        title: _0x3ed35a(_0x473ff3, _0x584dfe),
        subtitle: _0x16740b,
        artwork: _0x3f7b17(_0x473ff3, _0x584dfe),
        playing: _0x3cef2f,
        mode: "seek",
        onToggle: async () => {
          if (_0x584dfe.paused) {
            await _0x584dfe.play();
          } else {
            _0x584dfe.pause();
          }
        },
        onPrevious: () => {
          try {
            _0x584dfe.currentTime = Math.max(0, _0x584dfe.currentTime - 10);
          } catch {}
        },
        onNext: () => {
          try {
            _0x584dfe.currentTime = Math.min(_0x584dfe.duration || Infinity, _0x584dfe.currentTime + 10);
          } catch {}
        }
      });
    };
    _0x584dfe.addEventListener("play", () => _0x17daf5(true));
    _0x584dfe.addEventListener("playing", () => _0x17daf5(true));
    _0x584dfe.addEventListener("pause", () => {
      if (_0x27e0cb?.key === "tab:" + _0x2c63ba.id) {
        _0x17daf5(false);
      }
    });
    _0x584dfe.addEventListener("loadedmetadata", () => {
      if (!_0x584dfe.paused) {
        _0x17daf5(true);
      }
    });
    _0x584dfe.addEventListener("ended", () => _0x343ebe("tab:" + _0x2c63ba.id));
    _0x584dfe.addEventListener("emptied", () => _0x343ebe("tab:" + _0x2c63ba.id));
    if (!_0x584dfe.paused && !_0x584dfe.ended) {
      _0x17daf5(true);
    }
  }
  function _0x3306fa(_0xfa4c69) {
    let _0x5a18bf;
    try {
      _0x5a18bf = _0xfa4c69.iframe.contentDocument;
    } catch {
      return;
    }
    if (!_0x5a18bf?.documentElement) {
      return;
    }
    const _0x261baf = () => {
      try {
        if (_0x27e0cb?.key === "tab:" + _0xfa4c69.id && _0x3df950 && !_0x3df950.isConnected) {
          _0x343ebe("tab:" + _0xfa4c69.id);
        }
        _0x5a18bf.querySelectorAll("audio, video").forEach(_0x566d5e => _0x1b0932(_0xfa4c69, _0x5a18bf, _0x566d5e));
      } catch {}
    };
    _0x261baf();
    const _0x54017d = _0x2df975.get(_0xfa4c69);
    _0x54017d?.disconnect();
    if (window.MutationObserver) {
      const _0x3b413a = new MutationObserver(_0x261baf);
      _0x3b413a.observe(_0x5a18bf.documentElement, {
        childList: true,
        subtree: true
      });
      _0x2df975.set(_0xfa4c69, _0x3b413a);
    }
  }
  function _0x1eed44(_0x430c73) {
    _0x2df975.get(_0x430c73)?.disconnect();
    _0x2df975.delete(_0x430c73);
    _0x343ebe("tab:" + _0x430c73.id);
  }
  function _0x264e79() {
    _0x10a2bb("media-toggle")?.addEventListener("click", async () => {
      try {
        await _0x27e0cb?.onToggle?.();
      } catch {}
    });
    _0x10a2bb("media-prev")?.addEventListener("click", () => _0x27e0cb?.onPrevious?.());
    _0x10a2bb("media-next")?.addEventListener("click", () => _0x27e0cb?.onNext?.());
    _0x3ab95f.addEventListener?.("change", _0x583fbe);
    _0x583fbe();
  }
  const _0x286869 = {
    init: _0x264e79,
    setSource: _0x279efa,
    clear: _0x343ebe,
    watchTab: _0x3306fa,
    detachTab: _0x1eed44
  };
  return _0x286869;
})();
addEventListener("DOMContentLoaded", () => window.AlasisMediaControls.init());