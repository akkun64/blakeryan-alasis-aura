(function () {
  "use strict";
  const _0x184377 = {
    devtools: "extensionDevTools",
    dark: "extensionDarkPages",
    read: "extensionReadAloud",
    highlight: "extensionHighlighter",
    pip: "extensionPictureInPicture",
    stealth: "extensionStealth"
  };
  function _0x21146d(_0x570c03) {
    return !!window.NebulaSettings?.get(_0x184377[_0x570c03]);
  }
  function _0x1265f7(_0x298b41, _0x138f54, _0x2706c2) {
    let _0x4f34a2 = _0x298b41.getElementById(_0x138f54);
    if (!_0x4f34a2) {
      _0x4f34a2 = _0x298b41.createElement("style");
      _0x4f34a2.id = _0x138f54;
      _0x298b41.head?.appendChild(_0x4f34a2);
    }
    _0x4f34a2.textContent = _0x2706c2;
    return _0x4f34a2;
  }
  function _0xdc64ab(_0x223a7a, _0x17355c, _0x26f6a2) {
    if (_0x223a7a.querySelector("script[data-alasis-extension=\"eruda\"]")) {
      _0x26f6a2?.();
      return;
    }
    const _0x1ceeda = _0x223a7a.createElement("script");
    _0x1ceeda.src = _0x17355c;
    _0x1ceeda.dataset.alasisExtension = "eruda";
    _0x1ceeda.onload = _0x26f6a2;
    _0x223a7a.head?.appendChild(_0x1ceeda);
  }
  function _0x3d690e(_0x554d88) {
    if (!_0x21146d("devtools")) {
      _0x554d88.getElementById("alasis-eruda")?.remove();
      return;
    }
    _0xdc64ab(_0x554d88, "https://cdn.jsdelivr.net/npm/eruda/eruda.js", () => {
      try {
        if (_0x554d88.defaultView.eruda && !_0x554d88.defaultView.eruda._alasisStarted) {
          _0x554d88.defaultView.eruda.init();
          _0x554d88.defaultView.eruda._alasisStarted = true;
        }
      } catch {}
    });
  }
  function _0x34f8e3(_0x3f458e) {
    if (!_0x21146d("dark")) {
      _0x3f458e.getElementById("alasis-dark-pages")?.remove();
      return;
    }
    _0x1265f7(_0x3f458e, "alasis-dark-pages", "\n      html { background:#111 !important; }\n      body { background:#111 !important; color:#ddd !important; }\n      body, body * { scrollbar-color:#555 #151515 !important; }\n      a { color:#8ab4f8 !important; }\n      img, video, canvas, svg, iframe, picture { filter:invert(0.92) hue-rotate(180deg) !important; }\n      input, textarea, select, button { background:#1b1b1b !important; color:#ddd !important; border-color:#444 !important; }\n    ");
  }
  function _0x2bf53b(_0x4642ec) {
    let _0x160859 = _0x4642ec.getElementById("alasis-read-aloud");
    if (!_0x21146d("read")) {
      _0x160859?.remove();
      return;
    }
    if (!_0x160859) {
      _0x160859 = _0x4642ec.createElement("button");
      _0x160859.id = "alasis-read-aloud";
      _0x160859.type = "button";
      _0x160859.textContent = "Read aloud";
      _0x160859.style.cssText = "position:fixed;right:18px;bottom:18px;z-index:2147483647;border:1px solid #555;border-radius:10px;padding:9px 13px;background:#161616;color:#fff;font:600 13px system-ui;cursor:pointer;box-shadow:0 8px 24px #0008";
      _0x160859.onclick = () => {
        const _0x12b94a = _0x4642ec.getSelection()?.toString().trim();
        const _0x4c7817 = _0x12b94a || _0x4642ec.body?.innerText?.trim().slice(0, 30000) || "";
        if (!_0x4c7817 || !_0x4642ec.defaultView.speechSynthesis) {
          return;
        }
        _0x4642ec.defaultView.speechSynthesis.cancel();
        const _0x4d1c26 = new SpeechSynthesisUtterance(_0x4c7817);
        _0x4d1c26.onstart = () => {
          _0x160859.textContent = "Stop reading";
        };
        _0x4d1c26.onend = _0x4d1c26.onerror = () => {
          _0x160859.textContent = "Read aloud";
        };
        _0x4642ec.defaultView.speechSynthesis.speak(_0x4d1c26);
      };
      _0x4642ec.body?.appendChild(_0x160859);
    }
  }
  function _0x3ca043(_0x2b45a1) {
    let _0x1b1dc9 = _0x2b45a1.getElementById("alasis-highlight-button");
    if (!_0x21146d("highlight")) {
      _0x1b1dc9?.remove();
      _0x2b45a1.getElementById("alasis-highlights-clear")?.remove();
      return;
    }
    if (!_0x1b1dc9) {
      _0x1b1dc9 = _0x2b45a1.createElement("button");
      _0x1b1dc9.id = "alasis-highlight-button";
      _0x1b1dc9.type = "button";
      _0x1b1dc9.textContent = "Highlight";
      _0x1b1dc9.style.cssText = "position:fixed;display:none;z-index:2147483647;border:1px solid #555;border-radius:8px;padding:7px 10px;background:#ffe66d;color:#171717;font:600 12px system-ui;cursor:pointer;box-shadow:0 6px 18px #0008";
      _0x1b1dc9.onclick = () => {
        const _0x4dba30 = _0x2b45a1.getSelection();
        if (!_0x4dba30 || _0x4dba30.rangeCount === 0 || _0x4dba30.isCollapsed) {
          return;
        }
        const _0x145070 = _0x2b45a1.createElement("mark");
        _0x145070.style.cssText = "background:#ffe66d !important;color:#111 !important;border-radius:2px";
        try {
          _0x4dba30.getRangeAt(0).surroundContents(_0x145070);
          _0x4dba30.removeAllRanges();
        } catch {
          const _0x124915 = _0x4dba30.getRangeAt(0);
          const _0x55dab4 = _0x124915.cloneContents();
          _0x145070.appendChild(_0x55dab4);
          _0x124915.deleteContents();
          _0x124915.insertNode(_0x145070);
          _0x4dba30.removeAllRanges();
        }
        _0x1b1dc9.style.display = "none";
      };
      _0x2b45a1.body?.appendChild(_0x1b1dc9);
      _0x2b45a1.addEventListener("mouseup", () => {
        const _0x272558 = _0x2b45a1.getSelection();
        if (!_0x272558 || _0x272558.isCollapsed || !_0x272558.toString().trim()) {
          _0x1b1dc9.style.display = "none";
          return;
        }
        const _0x3b7364 = _0x272558.getRangeAt(0).getBoundingClientRect();
        _0x1b1dc9.style.left = Math.max(8, _0x3b7364.left) + "px";
        _0x1b1dc9.style.top = Math.max(8, _0x3b7364.bottom + 8) + "px";
        _0x1b1dc9.style.display = "block";
      });
    }
  }
  const _0x1a4124 = new WeakMap();
  const _0x53641e = Object.create(null);
  const _0x380639 = {
    a: [1072],
    c: [1089, 1010],
    d: [1281],
    e: [1077],
    g: [609],
    h: [1211],
    i: [1110, 305],
    j: [1112],
    l: [1231],
    o: [1086, 959, 1413],
    p: [1088, 961],
    s: [1109],
    u: [1405],
    v: [957, 1141],
    w: [1309],
    x: [1093],
    y: [1091, 947],
    A: [1040, 913],
    B: [1042, 914],
    C: [1057, 1017],
    E: [1045, 917],
    H: [1053, 919],
    I: [1030, 921],
    J: [1032],
    K: [1050, 922],
    M: [1052, 924],
    N: [925],
    O: [1054, 927, 1365],
    P: [1056, 929],
    S: [1029],
    T: [1058, 932],
    X: [1061, 935],
    Y: [1059, 933],
    Z: [918]
  };
  for (const [_0x4a7499, _0xebf014] of Object.entries(_0x380639)) {
    _0x53641e[_0x4a7499] = _0xebf014.map(_0x42aa81 => String.fromCodePoint(_0x42aa81));
  }
  const _0xae3a = [0, 0.16, 0.27, 0.4, 0.52];
  function _0x389f5(_0x17e5a1) {
    let _0x369632 = 2166136261;
    for (let _0x52d33c = 0; _0x52d33c < _0x17e5a1.length; _0x52d33c++) {
      _0x369632 ^= _0x17e5a1.charCodeAt(_0x52d33c);
      _0x369632 = Math.imul(_0x369632, 16777619);
    }
    return _0x369632 >>> 0;
  }
  function _0x1902fe(_0x3ac5b4, _0x528b5b, _0x2dc35f) {
    const _0x53b486 = String(_0x3ac5b4 || "");
    const _0x55c70e = window.Stealth;
    if (_0x55c70e && typeof _0x55c70e.scramble === "function") {
      return _0x55c70e.scramble(_0x53b486, _0x528b5b, _0x2dc35f);
    }
    const _0x29356c = _0xae3a[Math.max(0, Math.min(4, Number(_0x528b5b) || 0))];
    if (!_0x29356c) {
      return _0x53b486;
    }
    let _0x544f9d = "";
    for (let _0x143f2e = 0; _0x143f2e < _0x53b486.length; _0x143f2e++) {
      const _0x2587d0 = _0x53b486[_0x143f2e];
      const _0x580eef = _0x53641e[_0x2587d0];
      if (!_0x580eef) {
        _0x544f9d += _0x2587d0;
        continue;
      }
      const _0x79e0a2 = _0x389f5(_0x53b486 + ":" + _0x143f2e);
      _0x544f9d += _0x79e0a2 / 4294967296 < _0x29356c ? _0x580eef[(_0x79e0a2 >>> 8) % _0x580eef.length] : _0x2587d0;
    }
    return _0x544f9d;
  }
  function _0x30af33(_0x20405f) {
    const _0x3dc891 = _0x20405f.defaultView;
    if (!_0x3dc891 || !_0x20405f.body) {
      return;
    }
    const _0xc2e5c8 = _0x21146d("stealth") ? Math.max(0, Math.min(4, Number(window.NebulaSettings?.get("obfuscationLevel")) || 0)) : 0;
    let _0x20d20f = _0x1a4124.get(_0x20405f);
    if (!_0x20d20f) {
      _0x20d20f = {
        level: 0,
        originals: new Map(),
        transformed: new WeakMap(),
        seeds: new WeakMap(),
        observer: null
      };
      _0x1a4124.set(_0x20405f, _0x20d20f);
    }
    const _0x33d3f4 = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "NOSCRIPT", "CODE", "PRE"]);
    const _0x4dcb1d = _0x461f68 => {
      const _0x439ed3 = _0x461f68.parentElement;
      if (!_0x439ed3 || _0x33d3f4.has(_0x439ed3.tagName) || _0x439ed3.closest("[data-no-obf]") || _0x439ed3.isContentEditable) {
        return;
      }
      if (!_0x461f68.nodeValue || !_0x461f68.nodeValue.trim()) {
        return;
      }
      if (!_0x20d20f.originals.has(_0x461f68)) {
        _0x20d20f.originals.set(_0x461f68, _0x461f68.nodeValue);
      }
      const _0x1947f5 = _0x20d20f.originals.get(_0x461f68);
      let _0x1467b6 = _0x20d20f.seeds.get(_0x461f68);
      if (_0x1467b6 === undefined) {
        _0x1467b6 = Math.random() * 4294967296 >>> 0;
        _0x20d20f.seeds.set(_0x461f68, _0x1467b6);
      }
      const _0x5f3dde = _0x1902fe(_0x1947f5, _0xc2e5c8, _0x1467b6 + _0x1947f5.length);
      _0x20d20f.transformed.set(_0x461f68, _0x5f3dde);
      if (_0x461f68.nodeValue !== _0x5f3dde) {
        _0x461f68.nodeValue = _0x5f3dde;
      }
    };
    const _0x4ab2a5 = _0x1e9295 => {
      if (!_0x1e9295) {
        return;
      }
      if (_0x1e9295.nodeType === 3) {
        _0x4dcb1d(_0x1e9295);
        return;
      }
      if (_0x1e9295.nodeType !== 1 && _0x1e9295.nodeType !== 9) {
        return;
      }
      const _0x4edaf1 = _0x20405f.createTreeWalker(_0x1e9295, _0x3dc891.NodeFilter.SHOW_TEXT);
      let _0x532741;
      while (_0x532741 = _0x4edaf1.nextNode()) {
        _0x4dcb1d(_0x532741);
      }
    };
    const _0x18ce45 = () => {
      for (const [_0x2542f9, _0x3bd975] of _0x20d20f.originals) {
        try {
          _0x2542f9.nodeValue = _0x3bd975;
        } catch {}
      }
      _0x20d20f.originals.clear();
      _0x20d20f.transformed = new WeakMap();
    };
    if (_0xc2e5c8 === 0) {
      _0x20d20f.level = 0;
      _0x18ce45();
      return;
    }
    _0x20d20f.level = _0xc2e5c8;
    _0x4ab2a5(_0x20405f.body);
    if (!_0x20d20f.observer) {
      _0x20d20f.observer = new _0x3dc891.MutationObserver(_0x5a93e4 => {
        for (const _0x19bcea of _0x5a93e4) {
          if (_0x19bcea.type === "childList") {
            _0x19bcea.addedNodes.forEach(_0x4ab2a5);
            _0x19bcea.removedNodes.forEach(_0x21163b => {
              if (_0x21163b.nodeType === 3) {
                _0x20d20f.originals.delete(_0x21163b);
              }
            });
          } else if (_0x19bcea.type === "characterData") {
            const _0x37a9ec = _0x19bcea.target;
            if (_0x20d20f.transformed.get(_0x37a9ec) !== _0x37a9ec.nodeValue) {
              _0x20d20f.originals.set(_0x37a9ec, _0x37a9ec.nodeValue);
              _0x4dcb1d(_0x37a9ec);
            }
          }
        }
      });
      _0x20d20f.observer.observe(_0x20405f.body, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }
  }
  function _0x2df27e(_0x5e74b1) {
    if (!_0x21146d("pip")) {
      _0x5e74b1.querySelectorAll("[data-alasis-pip]").forEach(_0x57f920 => _0x57f920.remove());
      _0x5e74b1.querySelectorAll("video[data-alasis-pip-bound]").forEach(_0x33a825 => delete _0x33a825.dataset.alasisPipBound);
      return;
    }
    _0x5e74b1.querySelectorAll("video").forEach(_0xca9bd5 => {
      if (_0xca9bd5.dataset.alasisPipBound) {
        return;
      }
      _0xca9bd5.dataset.alasisPipBound = "1";
      const _0x218678 = _0x5e74b1.createElement("button");
      _0x218678.dataset.alasisPip = "1";
      _0x218678.type = "button";
      _0x218678.textContent = "PiP";
      _0x218678.style.cssText = "position:absolute;z-index:2147483646;border:1px solid #555;border-radius:6px;padding:5px 7px;background:#111d;color:#fff;font:600 11px system-ui;cursor:pointer";
      const _0xb293c9 = () => {
        const _0x440de9 = _0xca9bd5.getBoundingClientRect();
        _0x218678.style.left = _0x440de9.right - 42 + _0x5e74b1.defaultView.scrollX + "px";
        _0x218678.style.top = _0x440de9.top + 8 + _0x5e74b1.defaultView.scrollY + "px";
      };
      _0x218678.onclick = async () => {
        try {
          if (_0x5e74b1.pictureInPictureElement) {
            await _0x5e74b1.exitPictureInPicture();
          } else if (_0xca9bd5.requestPictureInPicture) {
            await _0xca9bd5.requestPictureInPicture();
          }
        } catch {}
      };
      _0x5e74b1.body?.appendChild(_0x218678);
      _0xb293c9();
      _0x5e74b1.defaultView.addEventListener("scroll", _0xb293c9, {
        passive: true
      });
      _0x5e74b1.defaultView.addEventListener("resize", _0xb293c9);
    });
  }
  function _0x598ee1(_0x4da78b) {
    let _0x7b5f21;
    try {
      _0x7b5f21 = _0x4da78b.contentDocument;
    } catch {
      return;
    }
    if (!_0x7b5f21 || !_0x7b5f21.head || !_0x7b5f21.body) {
      return;
    }
    try {
      _0x3d690e(_0x7b5f21);
      _0x34f8e3(_0x7b5f21);
      _0x2bf53b(_0x7b5f21);
      _0x3ca043(_0x7b5f21);
      _0x2df27e(_0x7b5f21);
      _0x30af33(_0x7b5f21);
    } catch {}
    if (!_0x7b5f21.documentElement.dataset.alasisExtensionObserver) {
      _0x7b5f21.documentElement.dataset.alasisExtensionObserver = "1";
      const _0x46af9b = new MutationObserver(() => {
        if (!_0x7b5f21.body) {
          return;
        }
        _0x34f8e3(_0x7b5f21);
        _0x2bf53b(_0x7b5f21);
        _0x3ca043(_0x7b5f21);
        _0x2df27e(_0x7b5f21);
        _0x30af33(_0x7b5f21);
      });
      _0x46af9b.observe(_0x7b5f21.body, {
        childList: true,
        subtree: true
      });
      _0x4da78b._alasisExtensionObserver = _0x46af9b;
    }
  }
  function _0x2c0329() {
    document.querySelectorAll("#frame-host iframe").forEach(_0x598ee1);
  }
  const _0xffa6ca = {
    attach: _0x598ee1,
    refresh: _0x2c0329
  };
  window.AlasisExtensions = _0xffa6ca;
})();