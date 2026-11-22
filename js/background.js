(() => {
  const _0x55821b = document.getElementById("bg-canvas");
  if (!_0x55821b) {
    return;
  }
  const _0x103e7f = _0x55821b.getContext("2d");
  const _0x1a2258 = {
    nebula: "Nebula",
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
  };
  const _0x2028ff = new Set(Object.keys(_0x1a2258).filter(_0x28ffd5 => _0x28ffd5 !== "nebula" && _0x28ffd5 !== "particles"));
  const _0x195a67 = new Set(["fog", "clouds", "topology", "trunk"]);
  const _0x504cc9 = new Set();
  let _0x4a3f3e = null;
  let _0x5bba9c = [];
  let _0x4d9685 = 0;
  let _0x489c79 = 0;
  let _0x5693f1 = 1;
  let _0x275e97 = 0;
  let _0x1ae1d1 = 0;
  let _0x546d0c = true;
  let _0x1c343b = "nebula";
  function _0x3bd38a(_0x276ae4) {
    let _0x2fd0d5 = document.getElementById(_0x276ae4);
    if (!_0x2fd0d5) {
      _0x2fd0d5 = document.createElement("div");
      _0x2fd0d5.id = _0x276ae4;
      _0x2fd0d5.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;display:none;overflow:hidden;";
      document.body.appendChild(_0x2fd0d5);
    }
    return _0x2fd0d5;
  }
  const _0x46b848 = _0x3bd38a("particles-js");
  const _0x1e2081 = _0x3bd38a("vanta-bg");
  const _0x278518 = _0x3bd38a("dither-bg");
  let _0x299b87 = null;
  function _0x2a9347() {
    _0x5693f1 = Math.min(devicePixelRatio || 1, 2);
    _0x4d9685 = _0x55821b.width = Math.floor(innerWidth * _0x5693f1);
    _0x489c79 = _0x55821b.height = Math.floor(innerHeight * _0x5693f1);
    _0x55821b.style.width = innerWidth + "px";
    _0x55821b.style.height = innerHeight + "px";
    _0x2a6d03();
  }
  function _0x2a6d03() {
    _0x5bba9c = [];
    const _0x41ca22 = innerWidth * innerHeight / _0x5693f1;
    const _0x33698b = [{
      n: _0x41ca22 / 9000,
      r: [0.3, 0.7],
      a: [0.15, 0.4],
      sp: 0.01,
      tw: 0.4
    }, {
      n: _0x41ca22 / 14000,
      r: [0.5, 1.1],
      a: [0.35, 0.7],
      sp: 0.028,
      tw: 0.8
    }, {
      n: _0x41ca22 / 34000,
      r: [0.9, 1.8],
      a: [0.6, 1],
      sp: 0.055,
      tw: 1.2
    }];
    for (const _0x5aff00 of _0x33698b) {
      for (let _0x589130 = 0; _0x589130 < _0x5aff00.n; _0x589130++) {
        _0x5bba9c.push({
          x: Math.random() * _0x4d9685,
          y: Math.random() * _0x489c79,
          r: (_0x5aff00.r[0] + Math.random() * (_0x5aff00.r[1] - _0x5aff00.r[0])) * _0x5693f1,
          a: _0x5aff00.a[0] + Math.random() * (_0x5aff00.a[1] - _0x5aff00.a[0]),
          sp: _0x5aff00.sp * _0x5693f1,
          twPhase: Math.random() * Math.PI * 2,
          twSpeed: (0.2 + Math.random() * 0.6) * _0x5aff00.tw * 0.001,
          warm: Math.random() < 0.1
        });
      }
    }
  }
  function _0x15318d(_0x17e2ba) {
    return getComputedStyle(document.documentElement).getPropertyValue(_0x17e2ba).trim();
  }
  function _0xd53b0c(_0x4788ba) {
    const _0x528031 = [{
      k: "--aurora-1",
      x: 0.18 + Math.sin(_0x4788ba * 0.00005) * 0.05,
      y: 0.12 + Math.cos(_0x4788ba * 0.00004) * 0.04,
      r: 0.62
    }, {
      k: "--aurora-2",
      x: 0.85 + Math.cos(_0x4788ba * 0.00004) * 0.04,
      y: 0.28 + Math.sin(_0x4788ba * 0.00006) * 0.04,
      r: 0.5
    }, {
      k: "--aurora-3",
      x: 0.5 + Math.sin(_0x4788ba * 0.000035 + 2) * 0.07,
      y: 0.95 + Math.cos(_0x4788ba * 0.00005) * 0.03,
      r: 0.55
    }];
    for (const _0x2577ae of _0x528031) {
      const _0x33bd4f = _0x15318d(_0x2577ae.k);
      if (!_0x33bd4f) {
        continue;
      }
      const _0x3c6162 = _0x2577ae.x * _0x4d9685;
      const _0xbe3c3a = _0x2577ae.y * _0x489c79;
      const _0x3aed79 = _0x2577ae.r * Math.max(_0x4d9685, _0x489c79);
      const _0x5ade78 = _0x103e7f.createRadialGradient(_0x3c6162, _0xbe3c3a, 0, _0x3c6162, _0xbe3c3a, _0x3aed79);
      _0x5ade78.addColorStop(0, _0x33bd4f);
      _0x5ade78.addColorStop(1, "rgba(0,0,0,0)");
      _0x103e7f.fillStyle = _0x5ade78;
      _0x103e7f.fillRect(0, 0, _0x4d9685, _0x489c79);
    }
  }
  function _0x321f04(_0x182f29) {
    for (const _0x18e807 of _0x5bba9c) {
      _0x18e807.x -= _0x18e807.sp;
      if (_0x18e807.x < -4) {
        _0x18e807.x = _0x4d9685 + 4;
        _0x18e807.y = Math.random() * _0x489c79;
      }
      const _0x1390dd = 0.72 + Math.sin(_0x18e807.twPhase + _0x182f29 * _0x18e807.twSpeed) * 0.28;
      const _0x1c0f3e = _0x18e807.a * _0x1390dd;
      _0x103e7f.beginPath();
      _0x103e7f.arc(_0x18e807.x, _0x18e807.y, _0x18e807.r, 0, Math.PI * 2);
      _0x103e7f.fillStyle = _0x18e807.warm ? "rgba(255,224,178," + _0x1c0f3e + ")" : "rgba(226,233,255," + _0x1c0f3e + ")";
      _0x103e7f.fill();
      if (_0x18e807.r > _0x5693f1 * 1.3) {
        const _0x4d4e9b = _0x103e7f.createRadialGradient(_0x18e807.x, _0x18e807.y, 0, _0x18e807.x, _0x18e807.y, _0x18e807.r * 5);
        _0x4d4e9b.addColorStop(0, "rgba(226,233,255," + _0x1c0f3e * 0.22 + ")");
        _0x4d4e9b.addColorStop(1, "rgba(226,233,255,0)");
        _0x103e7f.fillStyle = _0x4d4e9b;
        _0x103e7f.beginPath();
        _0x103e7f.arc(_0x18e807.x, _0x18e807.y, _0x18e807.r * 5, 0, Math.PI * 2);
        _0x103e7f.fill();
      }
    }
  }
  function _0x3c0c8a() {
    const _0x1e6d77 = _0x103e7f.createRadialGradient(_0x4d9685 / 2, _0x489c79 / 2, Math.min(_0x4d9685, _0x489c79) * 0.42, _0x4d9685 / 2, _0x489c79 / 2, Math.max(_0x4d9685, _0x489c79) * 0.75);
    _0x1e6d77.addColorStop(0, "rgba(0,0,0,0)");
    _0x1e6d77.addColorStop(1, "rgba(0,0,0,0.42)");
    _0x103e7f.fillStyle = _0x1e6d77;
    _0x103e7f.fillRect(0, 0, _0x4d9685, _0x489c79);
  }
  function _0x119104(_0x35c279) {
    _0x275e97 = requestAnimationFrame(_0x119104);
    if (_0x35c279 - _0x1ae1d1 < 31) {
      return;
    }
    _0x1ae1d1 = _0x35c279;
    _0x103e7f.clearRect(0, 0, _0x4d9685, _0x489c79);
    if (!_0x546d0c || _0x1c343b !== "nebula") {
      return;
    }
    _0xd53b0c(_0x35c279);
    _0x321f04(_0x35c279);
    _0x3c0c8a();
  }
  function _0x2d1fa3(_0x529b63) {
    const _0x1adede = window.AlasisRuntime?.baseURL || document.baseURI;
    const _0x497543 = new URL(_0x529b63, _0x1adede).href;
    if (_0x504cc9.has(_0x497543)) {
      return Promise.resolve(true);
    }
    return new Promise(_0x94fa8f => {
      const _0x5c6633 = document.createElement("script");
      _0x5c6633.src = _0x497543;
      _0x5c6633.onload = () => {
        _0x504cc9.add(_0x497543);
        _0x94fa8f(true);
      };
      _0x5c6633.onerror = () => {
        console.warn("[background] failed to load:", _0x497543);
        _0x94fa8f(false);
      };
      document.head.appendChild(_0x5c6633);
    });
  }
  function _0x213884(_0x269172) {
    return _0x269172.reduce((_0x22593f, _0x4b0597) => _0x22593f.then(() => _0x2d1fa3(_0x4b0597)), Promise.resolve());
  }
  function _0xd4d77d(_0x4fcb4e) {
    return parseInt(_0x4fcb4e.replace("#", ""), 16) || 9141247;
  }
  function _0x54a93c(_0x57c842) {
    const _0x270349 = _0xd4d77d(_0x57c842);
    return {
      r: _0x270349 >> 16 & 255,
      g: _0x270349 >> 8 & 255,
      b: _0x270349 & 255
    };
  }
  function _0x2ffcd5(_0x4b5a40, _0x20235b) {
    const _0x271386 = _0x54a93c(_0x4b5a40);
    return Math.round(_0x271386.r * _0x20235b) << 16 | Math.round(_0x271386.g * _0x20235b) << 8 | Math.round(_0x271386.b * _0x20235b);
  }
  function _0x16f163(_0x1003e6, _0x49a6a4) {
    const _0xf4d035 = _0x54a93c(_0x1003e6);
    return Math.round(_0xf4d035.r + (255 - _0xf4d035.r) * _0x49a6a4) << 16 | Math.round(_0xf4d035.g + (255 - _0xf4d035.g) * _0x49a6a4) << 8 | Math.round(_0xf4d035.b + (255 - _0xf4d035.b) * _0x49a6a4);
  }
  function _0x8303b4() {
    return _0x15318d("--accent") || "#8b7bff";
  }
  function _0x3d489b() {
    if (_0x4a3f3e) {
      try {
        _0x4a3f3e.destroy();
      } catch {}
      _0x4a3f3e = null;
    }
    if (window.pJSDom?.length) {
      for (const _0xb3c3d5 of window.pJSDom) {
        try {
          _0xb3c3d5.pJS.fn.vendors.destroypJS();
        } catch {}
      }
      window.pJSDom.length = 0;
    }
    if (_0x299b87?.destroy) {
      try {
        _0x299b87.destroy();
      } catch {}
    }
    _0x299b87 = null;
    _0x278518.innerHTML = "";
    _0x278518.style.display = "none";
    _0x46b848.innerHTML = "";
    _0x1e2081.innerHTML = "";
    _0x46b848.style.display = "none";
    _0x1e2081.style.display = "none";
    _0x55821b.style.display = "none";
    _0x103e7f.clearRect(0, 0, _0x4d9685, _0x489c79);
  }
  function _0x485010(_0x55931d) {
    const _0x436e9d = "/vendor/background/";
    if (_0x55931d === "particles") {
      return [_0x436e9d + "particles.min.js"];
    }
    if (!_0x2028ff.has(_0x55931d)) {
      return [];
    }
    const _0x5f2eac = [_0x436e9d + "three.min.js"];
    if (_0x195a67.has(_0x55931d)) {
      _0x5f2eac.push("/vendor/background/p5.min.js");
    }
    _0x5f2eac.push(_0x436e9d + "vanta." + _0x55931d + ".min.js");
    return _0x5f2eac;
  }
  async function _0x11a079() {
    const _0x3f9f5d = _0x8303b4();
    _0x46b848.style.display = "block";
    await _0x213884(_0x485010("particles"));
    if (!_0x546d0c || _0x1c343b !== "particles" || typeof window.particlesJS !== "function") {
      return;
    }
    const _0x8d5e6 = {
      value: _0x3f9f5d
    };
    const _0x5c4cf1 = {
      enable: true,
      distance: 150,
      color: _0x3f9f5d,
      opacity: 0.22,
      width: 1.2
    };
    window.particlesJS("particles-js", {
      particles: {
        number: {
          value: 110,
          density: {
            enable: true,
            value_area: 800
          }
        },
        color: _0x8d5e6,
        shape: {
          type: "circle"
        },
        opacity: {
          value: 0.6,
          random: true,
          anim: {
            enable: true,
            speed: 0.5,
            opacity_min: 0.25,
            sync: false
          }
        },
        size: {
          value: 3.2,
          random: true
        },
        line_linked: _0x5c4cf1,
        move: {
          enable: true,
          speed: 1.2,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out"
        }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: {
            enable: true,
            mode: "repulse"
          },
          resize: true
        },
        modes: {
          repulse: {
            distance: 100,
            duration: 0.4
          }
        }
      },
      retina_detect: true
    });
  }
  async function _0x25ac56(_0xb839c0) {
    _0x1e2081.style.display = "block";
    await _0x213884(_0x485010(_0xb839c0));
    if (!_0x546d0c || _0x1c343b !== _0xb839c0 || !window.VANTA?.[_0xb839c0.toUpperCase()]) {
      return;
    }
    const _0x5170b7 = _0x8303b4();
    const _0x2bd4ae = _0xd4d77d(_0x5170b7);
    const _0x3f749d = {
      el: _0x1e2081,
      THREE: window.THREE,
      p5: window.p5,
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      backgroundColor: 0,
      color: _0x2bd4ae,
      color1: _0x2bd4ae,
      color2: _0x2bd4ae
    };
    const _0x167319 = _0x3f749d;
    switch (_0xb839c0) {
      case "birds":
        _0x167319.colorMode = "lerp";
        _0x167319.quantity = 3;
        break;
      case "fog":
        _0x167319.highlightColor = _0x16f163(_0x5170b7, 0.18);
        _0x167319.midtoneColor = _0x2ffcd5(_0x5170b7, 0.45);
        _0x167319.lowlightColor = _0x2ffcd5(_0x5170b7, 0.15);
        _0x167319.baseColor = 0;
        _0x167319.blurFactor = 0.7;
        _0x167319.speed = 0.8;
        break;
      case "waves":
        _0x167319.color = _0x2ffcd5(_0x5170b7, 0.35);
        _0x167319.color1 = _0x2ffcd5(_0x5170b7, 0.35);
        _0x167319.color2 = _0x2ffcd5(_0x5170b7, 0.35);
        _0x167319.shininess = 20;
        _0x167319.waveSpeed = 0.5;
        _0x167319.waveHeight = 12;
        _0x167319.zoom = 0.85;
        break;
      case "net":
        _0x167319.points = 9;
        _0x167319.maxDistance = 20;
        _0x167319.spacing = 17;
        break;
      case "globe":
        _0x167319.size = 1;
        break;
      case "dots":
        _0x167319.size = 3;
        _0x167319.spacing = 35;
        _0x167319.showLines = true;
        break;
      case "halo":
        _0x167319.baseColor = _0x2bd4ae;
        _0x167319.color2 = _0x16f163(_0x5170b7, 0.55);
        _0x167319.size = 1.5;
        _0x167319.amplitudeFactor = 1;
        break;
      case "trunk":
        _0x167319.chaos = 1;
        break;
      case "clouds":
        _0x167319.skyColor = _0x2ffcd5(_0x5170b7, 0.08);
        _0x167319.cloudColor = _0x2ffcd5(_0x5170b7, 0.2);
        _0x167319.cloudShadowColor = 0;
        _0x167319.sunColor = _0x2ffcd5(_0x5170b7, 0.5);
        _0x167319.sunGlareColor = _0x2ffcd5(_0x5170b7, 0.35);
        _0x167319.sunlightColor = _0x2ffcd5(_0x5170b7, 0.4);
        _0x167319.speed = 0.8;
        break;
      case "topology":
        if (document.documentElement.dataset.christmas === "on") {
          const _0x29b2d9 = [3123562, 3590265, 1475406, 14240600, 12137542, 15751780];
          const _0x3d8372 = [464655, 1509645, 727826, 1706768];
          _0x167319.color = _0x29b2d9[Math.floor(Math.random() * _0x29b2d9.length)];
          _0x167319.color1 = _0x29b2d9[Math.floor(Math.random() * _0x29b2d9.length)];
          _0x167319.color2 = _0x29b2d9[Math.floor(Math.random() * _0x29b2d9.length)];
          _0x167319.backgroundColor = _0x3d8372[Math.floor(Math.random() * _0x3d8372.length)];
        } else {
          _0x167319.color = _0x2bd4ae;
          _0x167319.backgroundColor = _0x2ffcd5(_0x5170b7, 0.08);
        }
        break;
      case "rings":
        _0x167319.color = _0x2bd4ae;
        break;
    }
    try {
      _0x4a3f3e = window.VANTA[_0xb839c0.toUpperCase()](_0x167319);
    } catch (_0x44f7e2) {
      console.warn("Background effect failed:", _0xb839c0, _0x44f7e2);
      _0x3d489b();
      _0x55821b.style.display = "block";
    }
  }
  async function _0x1ab81e() {
    _0x278518.style.display = "block";
    _0x278518.style.background = "#0b0b0c";
    _0x55821b.style.display = "none";
    await _0x2d1fa3("/js/dither.js");
    if (!_0x546d0c || _0x1c343b !== "dither" || typeof window.createDither !== "function") {
      return;
    }
    _0x299b87 = window.createDither(_0x278518, {
      palette: ["#0b0b0c", "#26262a", "#4d4d54", "#8a8a92", "#c9c9d0", "#ffffff"],
      ditherMode: "bayer",
      pixelSize: 3,
      waveSpeed: 0.035,
      waveFrequency: 3,
      waveAmplitude: 0.35,
      contrast: 1.1,
      backgroundColor: "#0b0b0c",
      waveColor: "#ffffff",
      colorNum: 6,
      scale: 1,
      brightness: -0.03,
      enableMouseInteraction: true,
      mouseEffect: "ripple",
      mouseRadius: 0.22,
      mouseStrength: 0.8,
      trail: 0.6,
      clickRipple: true,
      intro: false,
      disableAnimation: window.matchMedia("(prefers-reduced-motion: reduce)").matches
    });
  }
  function _0x338e2a() {
    _0x3d489b();
    if (!_0x546d0c) {
      return;
    }
    if (_0x1c343b === "dither") {
      _0x1ab81e();
      return;
    }
    if (_0x1c343b === "nebula") {
      _0x55821b.style.display = "block";
      return;
    }
    if (_0x1c343b === "particles") {
      _0x11a079();
      return;
    }
    if (_0x2028ff.has(_0x1c343b)) {
      _0x25ac56(_0x1c343b);
    }
  }
  _0x2a9347();
  _0x55821b.style.display = "block";
  addEventListener("resize", _0x2a9347);
  _0x275e97 = requestAnimationFrame(_0x119104);
  const _0x4aef8c = window.NebulaSettings;
  _0x1c343b = _0x4aef8c?.get("backgroundEffect") || "nebula";
  _0x546d0c = _0x4aef8c?.get("animateBackground") !== false;
  _0x338e2a();
  window.NebulaBackground = {
    setEnabled(_0xb9a74a) {
      _0x546d0c = _0xb9a74a;
      if (_0x546d0c) {
        _0x338e2a();
      } else {
        _0x3d489b();
      }
    },
    setEffect(_0x50e0ef) {
      _0x1c343b = _0x1a2258[_0x50e0ef] ? _0x50e0ef : "nebula";
      if (_0x546d0c) {
        _0x338e2a();
      }
    },
    setTheme() {
      if (_0x546d0c && _0x1c343b !== "nebula") {
        _0x338e2a();
      }
    },
    effects: _0x1a2258
  };
})();