(() => {
  const _0x7803ab = document.getElementById("shortcut-grid");
  const _0x15efcf = window.NEBULA_DATA?.shortcuts || [];
  const _0x39a689 = _0x94f787 => {
    try {
      return new URL(_0x94f787).hostname.replace(/^www\./, "");
    } catch {
      return _0x94f787;
    }
  };
  _0x15efcf.forEach(_0x3c5f65 => {
    const _0x5da4c9 = document.createElement("button");
    _0x5da4c9.className = "card";
    _0x5da4c9.innerHTML = "<span class=\"card-icon\"><img class=\"card-favicon\" alt=\"\" loading=\"lazy\"></span><span class=\"card-name\"></span><span class=\"card-host\"></span>";
    _0x5da4c9.querySelector(".card-favicon").src = "/img/icons/" + _0x3c5f65.icon + ".svg?v=3";
    _0x5da4c9.querySelector(".card-name").textContent = _0x3c5f65.name;
    _0x5da4c9.querySelector(".card-host").textContent = _0x3c5f65.desc || _0x39a689(_0x3c5f65.url);
    _0x5da4c9.onclick = () => window.AlasisPage.open(_0x3c5f65.url);
    _0x7803ab.appendChild(_0x5da4c9);
  });
  const _0x586ac1 = document.getElementById("home-omni");
  const _0xc08f87 = () => {
    if (_0x586ac1.value.trim()) {
      window.AlasisPage.open(_0x586ac1.value.trim());
    }
  };
  _0x586ac1.addEventListener("keydown", _0x324fee => {
    if (_0x324fee.key === "Enter") {
      _0xc08f87();
    }
  });
  document.querySelectorAll(".home-engine-pills [data-engine]").forEach(_0x1b4b4a => _0x1b4b4a.addEventListener("click", () => {
    document.querySelectorAll(".home-engine-pills .pill").forEach(_0x485853 => _0x485853.classList.toggle("active", _0x485853 === _0x1b4b4a));
    window.AlasisPage.setEngine({
      "engine-b": "uv",
      "engine-c": "scramjet"
    }[_0x1b4b4a.dataset.engine] || _0x1b4b4a.dataset.engine);
  }));
  const _0x3963d7 = ["Press esc twice to panic escape", "VanilliaPXY is in beta, so don't expect crazy things from it", "Join the discord server!", "More games coming soon!", "Blake is tuff vro", "I failed NNN on the first day 😭", "Please Ram Altman don’t take my RAM 😭", "We will miss the leather jacket."];
  let _0x41c60e = -1;
  const _0x32dd61 = document.getElementById("home-tip");
  const _0x22f985 = () => {
    let _0x427754 = Math.floor(Math.random() * _0x3963d7.length);
    while (_0x3963d7.length > 1 && _0x427754 === _0x41c60e) {
      _0x427754 = Math.floor(Math.random() * _0x3963d7.length);
    }
    _0x41c60e = _0x427754;
    if (_0x427754 === 2) {
      _0x32dd61.innerHTML = "Join the <a href=\"https://discord.gg/uwpEXzW3qY\" target=\"_blank\" rel=\"noopener noreferrer\">discord server</a>!";
    } else {
      _0x32dd61.textContent = _0x3963d7[_0x427754];
    }
  };
  _0x22f985();
  setInterval(_0x22f985, 20000);
})();