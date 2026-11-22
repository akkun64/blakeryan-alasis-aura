(function () {
  "use strict";
  const _0x3c8df5 = {
    a: [1072],
    c: [1089, 1010],
    d: [1281],
    e: [1077],
    g: [609],
    h: [1211],
    i: [1110],
    j: [1112],
    k: [1082],
    l: [1231],
    n: [1400],
    o: [1086, 959, 1413],
    p: [1088],
    q: [1307],
    s: [1109],
    t: [964],
    u: [1405],
    v: [957, 1141],
    w: [1309],
    x: [1093],
    y: [1091],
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
  const _0x4c89b3 = Object.create(null);
  for (const [_0x3b8a22, _0x1d9c69] of Object.entries(_0x3c8df5)) {
    _0x4c89b3[_0x3b8a22] = _0x1d9c69.map(_0x4c2f59 => String.fromCodePoint(_0x4c2f59));
  }
  const _0x3172bc = [0, 0.18, 0.36, 0.55, 0.78];
  const _0x126ba3 = /[A-Za-z]+/g;
  const _0x4c85cf = new Map();
  const _0x4e85c6 = new WeakMap();
  let _0x40d3c4 = null;
  let _0x39d583 = false;
  let _0x2e0b87 = 0;
  function _0x40c924(_0x245630) {
    const _0x48f9bc = Math.round(Number(_0x245630) || 0);
    return Math.max(0, Math.min(4, _0x48f9bc));
  }
  function _0x386047() {
    const _0x3749d1 = Number(window.__ALASIS_STEALTH_LEVEL__);
    if (window.__ALASIS_STEALTH_LEVEL__ != null && Number.isFinite(_0x3749d1)) {
      return _0x40c924(_0x3749d1);
    }
    try {
      const _0x11f068 = localStorage.getItem("endis_stealthLevel");
      if (_0x11f068 !== null) {
        return _0x40c924(_0x11f068);
      }
      const _0x19d4e7 = JSON.parse(localStorage.getItem("nebula-settings") || "{}");
      if (_0x19d4e7.obfuscationLevel !== undefined) {
        return _0x40c924(_0x19d4e7.obfuscationLevel);
      }
    } catch {}
    return 4;
  }
  function _0x21d5a2(_0x5d6f98) {
    let _0x2f7623 = 2166136261;
    for (let _0x3764ed = 0; _0x3764ed < _0x5d6f98.length; _0x3764ed++) {
      _0x2f7623 ^= _0x5d6f98.charCodeAt(_0x3764ed);
      _0x2f7623 = Math.imul(_0x2f7623, 16777619);
    }
    return _0x2f7623 >>> 0;
  }
  function _0x585f8c(_0x388220) {
    let _0x50d879 = _0x4e85c6.get(_0x388220);
    if (_0x50d879 === undefined) {
      _0x50d879 = Math.random() * 4294967296 >>> 0;
      _0x4e85c6.set(_0x388220, _0x50d879);
    }
    return _0x50d879;
  }
  function _0x5731ba(_0x111c0f, _0x39fac7, _0x3f56ff) {
    const _0x55514f = String(_0x111c0f == null ? "" : _0x111c0f);
    const _0xa34078 = _0x3172bc[_0x40c924(_0x39fac7)];
    if (!_0xa34078 || !_0x55514f) {
      return _0x55514f;
    }
    const _0x407de1 = _0x3f56ff === undefined || _0x3f56ff === null ? _0x21d5a2(_0x55514f) : _0x3f56ff >>> 0;
    const _0x27ef08 = new Array(_0x55514f.length).fill(-1);
    for (let _0x18d7de = 0; _0x18d7de < _0x55514f.length; _0x18d7de++) {
      const _0x3afd31 = _0x4c89b3[_0x55514f[_0x18d7de]];
      if (!_0x3afd31) {
        continue;
      }
      const _0x2831c7 = _0x21d5a2(_0x407de1 + ":" + _0x18d7de + ":" + _0x55514f[_0x18d7de]);
      if (_0x2831c7 / 4294967296 < _0xa34078) {
        _0x27ef08[_0x18d7de] = (_0x2831c7 >>> 9) % _0x3afd31.length;
      }
    }
    if (_0x40c924(_0x39fac7) >= 2) {
      _0x126ba3.lastIndex = 0;
      let _0x11ba6d;
      while (_0x11ba6d = _0x126ba3.exec(_0x55514f)) {
        if (_0x11ba6d[0].length < 3) {
          continue;
        }
        const _0xb3a26b = _0x11ba6d.index;
        const _0x147ded = _0xb3a26b + _0x11ba6d[0].length;
        let _0x165947 = false;
        for (let _0xaf1379 = _0xb3a26b; _0xaf1379 < _0x147ded; _0xaf1379++) {
          if (_0x27ef08[_0xaf1379] >= 0) {
            _0x165947 = true;
            break;
          }
        }
        if (_0x165947) {
          continue;
        }
        let _0x5923ea = -1;
        let _0x12dbd1 = -1;
        for (let _0x24face = _0xb3a26b; _0x24face < _0x147ded; _0x24face++) {
          const _0x2730c6 = _0x4c89b3[_0x55514f[_0x24face]];
          if (!_0x2730c6) {
            continue;
          }
          const _0x334f0f = _0x21d5a2(_0x407de1 + ":pick:" + _0x24face);
          if (_0x334f0f > _0x12dbd1) {
            _0x12dbd1 = _0x334f0f;
            _0x5923ea = _0x24face;
          }
        }
        if (_0x5923ea >= 0) {
          _0x27ef08[_0x5923ea] = _0x21d5a2(_0x407de1 + ":glyph:" + _0x5923ea) % _0x4c89b3[_0x55514f[_0x5923ea]].length;
        }
      }
    }
    let _0x3a78c6 = "";
    for (let _0x4d9aee = 0; _0x4d9aee < _0x55514f.length; _0x4d9aee++) {
      _0x3a78c6 += _0x27ef08[_0x4d9aee] >= 0 ? _0x4c89b3[_0x55514f[_0x4d9aee]][_0x27ef08[_0x4d9aee]] : _0x55514f[_0x4d9aee];
    }
    return _0x3a78c6;
  }
  function _0x48086c(_0x57a9b9, _0x572f09 = _0x2e0b87) {
    return _0x5731ba(_0x57a9b9, _0x572f09);
  }
  const _0x799c18 = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "NOSCRIPT", "CODE", "PRE"]);
  function _0x43df92(_0x55b1fd) {
    const _0x235b9c = _0x55b1fd.parentElement;
    return !_0x235b9c || _0x799c18.has(_0x235b9c.tagName) || !!_0x235b9c.closest("[data-no-obf]") || _0x235b9c.isContentEditable || !_0x55b1fd.nodeValue || !_0x55b1fd.nodeValue.trim();
  }
  function _0x1bae16(_0x52b454, _0x9b9459) {
    if (_0x43df92(_0x52b454)) {
      return;
    }
    const _0x27617e = _0x4c85cf.get(_0x52b454);
    const _0x2e64f3 = _0x9b9459 !== undefined ? _0x9b9459 : _0x27617e ? _0x27617e.original : _0x52b454.nodeValue;
    const _0x1e54d2 = _0x5731ba(_0x2e64f3, _0x2e0b87, _0x585f8c(_0x52b454) + _0x2e64f3.length);
    const _0x51ce40 = {
      original: _0x2e64f3,
      written: _0x1e54d2
    };
    _0x4c85cf.set(_0x52b454, _0x51ce40);
    if (_0x52b454.nodeValue !== _0x1e54d2) {
      _0x52b454.nodeValue = _0x1e54d2;
    }
  }
  function _0x13f3de(_0x8765a8) {
    if (!_0x8765a8) {
      return;
    }
    if (_0x8765a8.nodeType === 3) {
      _0x1bae16(_0x8765a8);
      return;
    }
    if (_0x8765a8.nodeType !== 1 && _0x8765a8.nodeType !== 9) {
      return;
    }
    const _0x4898d7 = document.createTreeWalker(_0x8765a8, NodeFilter.SHOW_TEXT);
    let _0x20029e;
    while (_0x20029e = _0x4898d7.nextNode()) {
      _0x1bae16(_0x20029e);
    }
  }
  function _0x139623(_0x1101c3) {
    if (_0x1101c3.nodeType === 3) {
      _0x4c85cf.delete(_0x1101c3);
      return;
    }
    if (_0x1101c3.nodeType !== 1) {
      return;
    }
    const _0x400cf = document.createTreeWalker(_0x1101c3, NodeFilter.SHOW_TEXT);
    let _0x40f93f;
    while (_0x40f93f = _0x400cf.nextNode()) {
      _0x4c85cf.delete(_0x40f93f);
    }
  }
  function _0x36ed63() {
    if (document.body && _0x39d583) {
      _0x13f3de(document.body);
    }
  }
  function _0x3e3c8b() {
    if (_0x40d3c4) {
      _0x40d3c4.disconnect();
    }
    _0x40d3c4 = null;
    for (const [_0xa9e41e, _0x1676ed] of _0x4c85cf) {
      try {
        if (_0xa9e41e.nodeValue === _0x1676ed.written) {
          _0xa9e41e.nodeValue = _0x1676ed.original;
        }
      } catch {}
    }
    _0x4c85cf.clear();
    _0x39d583 = false;
    _0x2e0b87 = 0;
  }
  function _0x20a740() {
    if (!document.body) {
      return;
    }
    _0x39d583 = true;
    _0x36ed63();
    if (_0x40d3c4) {
      _0x40d3c4.disconnect();
    }
    _0x40d3c4 = new MutationObserver(_0x5e7cf2 => {
      for (const _0x596aad of _0x5e7cf2) {
        if (_0x596aad.type === "childList") {
          _0x596aad.addedNodes.forEach(_0x13f3de);
          _0x596aad.removedNodes.forEach(_0x139623);
        } else if (_0x596aad.type === "characterData") {
          const _0x63c382 = _0x596aad.target;
          const _0x2daefe = _0x4c85cf.get(_0x63c382);
          if (!_0x2daefe || _0x2daefe.written !== _0x63c382.nodeValue) {
            _0x1bae16(_0x63c382, _0x63c382.nodeValue);
          }
        }
      }
    });
    _0x40d3c4.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }
  function _0x1b35c2(_0xaec7ec) {
    _0x2e0b87 = _0x40c924(_0xaec7ec);
    try {
      if (window.__ALASIS_STEALTH_LEVEL__ === undefined) {
        localStorage.setItem("endis_stealthLevel", String(_0x2e0b87));
      }
    } catch {}
    if (_0x2e0b87 === 0) {
      _0x3e3c8b();
      return;
    }
    if (!_0x39d583) {
      _0x20a740();
    } else {
      _0x36ed63();
    }
  }
  function _0x24e9ba() {
    _0x2e0b87 = _0x386047();
    if (_0x2e0b87 > 0) {
      _0x20a740();
    }
  }
  window.Stealth = {
    getLevel: () => _0x2e0b87,
    setLevel: _0x1b35c2,
    refresh: _0x36ed63,
    isActive: () => _0x39d583,
    homoglyph: _0x48086c,
    homoglyphStable: _0x48086c,
    scramble: _0x5731ba,
    applyObfuscation: _0x186024 => _0x186024 ? _0x20a740() : _0x3e3c8b()
  };
  window.addEventListener("storage", _0x46b61b => {
    if (window.__ALASIS_STEALTH_LEVEL__ !== undefined) {
      _0x1b35c2(window.__ALASIS_STEALTH_LEVEL__);
    } else if (_0x46b61b.key === "endis_stealthLevel" && _0x46b61b.newValue !== null) {
      _0x1b35c2(_0x46b61b.newValue);
    } else if (_0x46b61b.key === "nebula-settings" && _0x46b61b.newValue !== null) {
      try {
        const _0x2fb84a = JSON.parse(_0x46b61b.newValue);
        if (_0x2fb84a.obfuscationLevel !== undefined) {
          _0x1b35c2(_0x2fb84a.obfuscationLevel);
        }
      } catch {}
    }
  });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x24e9ba);
  } else {
    _0x24e9ba();
  }
})();