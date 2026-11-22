window.AlasisChat = (() => {
  const _0x31662a = _0x28d5ed => document.getElementById(_0x28d5ed);
  const _0x45052f = [];
  let _0x5031a0 = new Map();
  const _0x19e9b9 = ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "🥲", "😊", "😇", "🙂", "🙃", "😉", "😍", "🥰", "😘", "😋", "😎", "🤓", "🫡", "🤔", "🫠", "😴", "😭", "🥹", "😤", "😡", "🤯", "🥳", "🫶", "❤️", "🧡", "💛", "💚", "💙", "💜", "🖤", "🤍", "💯", "🔥", "✨", "⭐", "🎉", "🎂", "👀", "👍", "👎", "👏", "🙌", "🙏", "🤝", "💀", "🤡", "🐸", "🐱", "🐶", "🍕", "🍔", "🍟", "⚽", "🏀", "🎮", "🎧", "🚀", "🌈", "☀️", "🌙"];
  let _0x4af781 = null;
  let _0x75cc4b = null;
  let _0x23498c = "general";
  let _0x3d1ddc = null;
  let _0x320b67 = null;
  let _0x4dea4e = null;
  let _0x30f849 = new Set();
  const _0x3304e7 = new Set();
  const _0x206903 = new Map();
  const _0x25e6ac = new Set();
  const _0x46a02a = new Map();
  let _0x5034cc = 0;
  let _0x32a3a7 = [];
  let _0x37e886 = "";
  let _0x4f12d8 = 0;
  let _0x2c6bce = null;
  let _0xf8649 = new Set();
  let _0x4b39e6 = false;
  let _0x378657 = new Set();
  let _0x5ae505 = [];
  let _0x2f981e = null;
  let _0x84f454 = [];
  let _0x42513a = false;
  let _0x5c3185 = null;
  let _0x5b4e97 = [];
  let _0x242231 = null;
  let _0x4d6e63 = false;
  let _0x30f3ac = false;
  let _0x622f08 = false;
  let _0x257aff = "";
  let _0x52b5cb = 0;
  let _0x19a4e8 = false;
  let _0x916f4e = null;
  let _0x2d2d59 = null;
  let _0x852df6 = 0;
  let _0x8a5c56 = 0;
  let _0x455394 = null;
  let _0x49c624 = null;
  let _0x177973 = 0;
  const _0x1118d4 = new Map();
  const _0x5ac5a1 = new Map();
  const _0x52ace4 = new Map();
  const _0x453552 = new Set();
  const _0x2d5b8e = _0x5beeda => _0x5beeda?.user_metadata || {};
  function _0x119f13(_0x56772a, _0x4d2962 = 40) {
    return String(_0x56772a || "").trim().slice(0, _0x4d2962);
  }
  function _0x52fef4(_0x5a5e98) {
    const _0x15257b = _0x2d5b8e(_0x5a5e98);
    const _0x9c10e4 = _0x15257b.display_name || _0x15257b.name || _0x15257b.full_name || _0x15257b.username;
    return _0x119f13(_0x9c10e4 || _0x5a5e98?.email?.split("@")[0] || "Alasis user", 40);
  }
  function _0x1d36c5(_0x9d6a09) {
    const _0x527524 = _0x2d5b8e(_0x9d6a09);
    return _0x119f13(_0x527524.username || _0x527524.preferred_username || "", 24);
  }
  function _0x405eb3() {
    return "alasis-chat-unread:" + (_0x75cc4b?.id || "guest");
  }
  function _0x201a5d() {
    return ["owner", "admin"].includes(_0x2ab3a9);
  }
  function _0x468a27() {
    const _0x3910ab = _0x31662a("chat-info-channels");
    const _0xffe911 = _0x31662a("chat-text-channels");
    if (!_0x3910ab || !_0xffe911) {
      return;
    }
    _0x3910ab.replaceChildren();
    _0xffe911.replaceChildren();
    for (const _0x101c84 of _0x5031a0.values()) {
      const _0x2555d1 = document.createElement("button");
      _0x2555d1.type = "button";
      _0x2555d1.className = "channel-row" + (_0x101c84.id === _0x23498c && !_0x3d1ddc ? " current" : "");
      _0x2555d1.dataset.channel = _0x101c84.id;
      _0x2555d1.setAttribute("aria-current", _0x101c84.id === _0x23498c && !_0x3d1ddc ? "page" : "false");
      const _0x39abb2 = document.createElement("span");
      _0x39abb2.className = "channel-item";
      const _0x2ae3c9 = document.createElement("span");
      _0x2ae3c9.dataset.icon = _0x101c84.icon || "message-circle";
      const _0x1600ed = document.createElement("span");
      _0x1600ed.className = "channel-name";
      _0x1600ed.textContent = _0x101c84.name;
      _0x39abb2.append(_0x2ae3c9, _0x1600ed);
      _0x2555d1.appendChild(_0x39abb2);
      _0x2555d1.addEventListener("click", () => _0x840f58(_0x101c84.id));
      _0x5c12a3(_0x2555d1, _0x3304e7.has(_0x101c84.id), _0x206903.get(_0x101c84.id) || 0);
      (_0x101c84.category === "information" ? _0x3910ab : _0xffe911).appendChild(_0x2555d1);
    }
    const _0x2f5b48 = document.querySelector(".information-channel-group");
    if (_0x2f5b48) {
      _0x2f5b48.hidden = !_0x3910ab.children.length;
    }
    window.NebulaIcons?.render?.(_0x3910ab);
    window.NebulaIcons?.render?.(_0xffe911);
  }
  async function _0x3528a1() {
    const {
      data: _0x456cdb,
      error: _0x4bdf6e
    } = await _0x4af781.from("alasis_chat_channels").select("id,name,icon,category,staff_only,sort_order").order("category", {
      ascending: true
    }).order("sort_order", {
      ascending: true
    }).order("name", {
      ascending: true
    });
    if (_0x4bdf6e) {
      throw _0x4bdf6e;
    }
    const _0x2b2d2e = (_0x456cdb || []).filter(_0x4e4c2a => /^[a-z0-9][a-z0-9-]{0,39}$/.test(_0x4e4c2a.id || "") && /^[a-z][a-z0-9-]{0,49}$/.test(_0x4e4c2a.icon || ""));
    _0x5031a0 = new Map(_0x2b2d2e.map(_0x284b94 => [_0x284b94.id, _0x284b94]));
    _0x45052f.splice(0, _0x45052f.length, ..._0x2b2d2e.map(_0x4f1f5b => _0x4f1f5b.id));
    _0x468a27();
    if (!_0x5031a0.has(_0x23498c) && _0x45052f.length) {
      _0x23498c = _0x45052f[0];
    }
    const _0x275a72 = _0x31662a("chat-channel-create");
    if (_0x275a72) {
      _0x275a72.hidden = !_0x201a5d();
    }
  }
  function _0x135912(_0x2cbaaf = "") {
    const _0x13e151 = _0x31662a("chat-channel-icon-grid");
    if (!_0x13e151) {
      return;
    }
    _0x13e151.replaceChildren();
    const _0xb7692b = window.lucide;
    if (!_0xb7692b) {
      _0x13e151.textContent = "Lucide is still loading. Try again in a moment.";
      return;
    }
    const _0x5c823f = String(_0x2cbaaf || "").trim().toLowerCase();
    const _0x4facee = Object.keys(_0xb7692b).filter(_0x3878a6 => /^[A-Z]/.test(_0x3878a6) && _0xb7692b[_0x3878a6] && (typeof _0xb7692b[_0x3878a6] === "function" || typeof _0xb7692b[_0x3878a6] === "object")).map(_0x446f9a => _0x446f9a.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()).filter(_0x3dd121 => !_0x5c823f || _0x3dd121.includes(_0x5c823f)).sort().slice(0, 180);
    _0x4facee.forEach(_0x430671 => {
      const _0x33ebba = document.createElement("button");
      _0x33ebba.type = "button";
      _0x33ebba.className = "chat-channel-icon-option";
      _0x33ebba.dataset.iconName = _0x430671;
      _0x33ebba.title = _0x430671;
      _0x33ebba.setAttribute("aria-label", _0x430671);
      const _0x205751 = document.createElement("span");
      _0x205751.dataset.icon = _0x430671;
      const _0x3b6690 = document.createElement("span");
      _0x3b6690.textContent = _0x430671;
      _0x33ebba.append(_0x205751, _0x3b6690);
      _0x33ebba.addEventListener("click", () => {
        _0x31662a("chat-channel-icon").value = _0x430671;
        _0x31662a("chat-channel-icon-selected").replaceChildren(_0x205751.cloneNode(true));
        _0x31662a("chat-channel-icon-selected").setAttribute("aria-label", _0x430671);
        _0x13e151.querySelectorAll(".selected").forEach(_0x3fe4d0 => _0x3fe4d0.classList.remove("selected"));
        _0x33ebba.classList.add("selected");
        window.NebulaIcons?.render?.(_0x31662a("chat-channel-icon-selected"));
      });
      _0x13e151.appendChild(_0x33ebba);
    });
    if (!_0x4facee.length) {
      _0x13e151.textContent = "No matching Lucide icons.";
    }
    window.NebulaIcons?.render?.(_0x13e151);
  }
  async function _0x3f2d09() {
    if (!_0x201a5d() || !_0x75cc4b || !_0x4af781) {
      return;
    }
    const _0x147539 = _0x119f13(_0x31662a("chat-channel-name")?.value, 40).toLowerCase().replace(/[^a-z0-9 -]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-");
    const _0x2e7795 = String(_0x31662a("chat-channel-icon")?.value || "message-circle");
    const _0x5d8932 = _0x31662a("chat-channel-category")?.value === "information" ? "information" : "text";
    const _0x86bce0 = _0x31662a("chat-channel-staff-only")?.checked === true;
    if (!_0x147539 || !/^[a-z0-9][a-z0-9-]{0,39}$/.test(_0x147539)) {
      _0x5f7272("Enter a valid channel name.");
      return;
    }
    if (!/^[a-z][a-z0-9-]{0,49}$/.test(_0x2e7795) || !window.lucide) {
      _0x5f7272("Choose an icon from the Lucide library.");
      return;
    }
    const _0x34ab34 = _0x31662a("chat-channel-save");
    if (_0x34ab34) {
      _0x34ab34.disabled = true;
    }
    try {
      const {
        error: _0x56b442
      } = await _0x4af781.from("alasis_chat_channels").insert({
        id: _0x147539,
        name: _0x147539,
        icon: _0x2e7795,
        category: _0x5d8932,
        staff_only: _0x86bce0,
        sort_order: (_0x5031a0.size + 1) * 10,
        created_by: _0x75cc4b.id
      });
      if (_0x56b442) {
        throw _0x56b442;
      }
      _0x31662a("chat-channel-create-modal").hidden = true;
      _0x31662a("chat-channel-name").value = "";
      _0x31662a("chat-channel-staff-only").checked = false;
      await _0x3528a1();
      await _0x840f58(_0x147539);
      _0x5f7272("");
    } catch (_0x1e8145) {
      _0x5f7272(_0x1e8145?.code === "23505" ? "A channel with that name already exists." : _0x1e8145?.message || "The channel could not be created.");
    } finally {
      if (_0x34ab34) {
        _0x34ab34.disabled = false;
      }
    }
  }
  function _0x28542d() {
    _0x3304e7.clear();
    _0x206903.clear();
    _0x25e6ac.clear();
    _0x46a02a.clear();
    try {
      const _0x1aa243 = JSON.parse(localStorage.getItem(_0x405eb3()) || "{}");
      (_0x1aa243.channels || []).forEach(_0x1458f8 => _0x3304e7.add(_0x1458f8));
      Object.entries(_0x1aa243.channelPings || {}).forEach(([_0x172973, _0x23d951]) => _0x206903.set(_0x172973, Number(_0x23d951) || 0));
      (_0x1aa243.dms || []).forEach(_0x30d153 => _0x25e6ac.add(_0x30d153));
      Object.entries(_0x1aa243.dmPings || {}).forEach(([_0x4b9cab, _0x25bfb5]) => _0x46a02a.set(_0x4b9cab, Number(_0x25bfb5) || 0));
    } catch {}
    _0x45052f.forEach(_0x3cd738 => _0x5c12a3(document.querySelector("[data-channel=\"" + _0x3cd738 + "\"]"), _0x3304e7.has(_0x3cd738), _0x206903.get(_0x3cd738) || 0));
  }
  function _0x35e755() {
    try {
      localStorage.setItem(_0x405eb3(), JSON.stringify({
        channels: [..._0x3304e7],
        channelPings: Object.fromEntries(_0x206903),
        dms: [..._0x25e6ac],
        dmPings: Object.fromEntries(_0x46a02a)
      }));
    } catch {}
  }
  function _0x5c12a3(_0x34f6bf, _0x541b4e, _0x101474 = 0) {
    if (!_0x34f6bf) {
      return;
    }
    _0x34f6bf.classList.toggle("unread", Boolean(_0x541b4e || _0x101474));
    let _0x148ffa = _0x34f6bf.querySelector(":scope > .channel-badge");
    if (_0x101474 > 0) {
      if (!_0x148ffa) {
        _0x148ffa = document.createElement("span");
        _0x148ffa.className = "channel-badge";
        _0x34f6bf.appendChild(_0x148ffa);
      }
      _0x148ffa.classList.remove("dot");
      _0x148ffa.textContent = String(Math.min(_0x101474, 99)) + (_0x101474 > 99 ? "+" : "");
      _0x148ffa.setAttribute("aria-label", _0x101474 + " new ping" + (_0x101474 === 1 ? "" : "s"));
    } else if (_0x541b4e) {
      if (!_0x148ffa) {
        _0x148ffa = document.createElement("span");
        _0x148ffa.className = "channel-badge dot";
        _0x34f6bf.appendChild(_0x148ffa);
      }
      _0x148ffa.classList.add("dot");
      _0x148ffa.textContent = "";
      _0x148ffa.setAttribute("aria-label", "Unread messages");
    } else if (_0x148ffa) {
      _0x148ffa.remove();
    }
  }
  function _0x1b2ea9(_0x363e6f) {
    const _0x4be908 = String(_0x363e6f?.content || "");
    if (/(^|[^a-z0-9_])@(everyone|here)(?=$|[^a-z0-9_])/i.test(_0x4be908)) {
      return true;
    }
    const _0x19e0c7 = _0x1d36c5(_0x75cc4b);
    return Boolean(_0x19e0c7 && new RegExp("(^|[^a-z0-9_])@" + _0x19e0c7.toLowerCase() + "(?=$|[^a-z0-9_])", "i").test(_0x4be908));
  }
  function _0x3ccd57(_0x618b75) {
    if (!_0x618b75?.channel || _0x618b75.user_id === _0x75cc4b?.id || _0x618b75.channel === _0x23498c && !_0x3d1ddc) {
      return;
    }
    _0x3304e7.add(_0x618b75.channel);
    if (_0x1b2ea9(_0x618b75)) {
      _0x206903.set(_0x618b75.channel, (_0x206903.get(_0x618b75.channel) || 0) + 1);
    }
    _0x5c12a3(document.querySelector("[data-channel=\"" + _0x618b75.channel + "\"]"), true, _0x206903.get(_0x618b75.channel) || 0);
    _0x35e755();
  }
  function _0x40edd5(_0x2fde58, _0x27a4ab) {
    if (!_0x27a4ab || _0x2fde58?.sender_id === _0x75cc4b?.id || _0x3d1ddc?.id === _0x27a4ab) {
      return;
    }
    _0x25e6ac.add(_0x27a4ab);
    if (_0x1b2ea9(_0x2fde58)) {
      _0x46a02a.set(_0x27a4ab, (_0x46a02a.get(_0x27a4ab) || 0) + 1);
    }
    const _0x440948 = document.querySelector("[data-conversation-id=\"" + _0x27a4ab + "\"]");
    _0x5c12a3(_0x440948, true, _0x46a02a.get(_0x27a4ab) || 0);
    _0x35e755();
  }
  function _0x168276(_0x46dbce) {
    _0x3304e7.delete(_0x46dbce);
    _0x206903.delete(_0x46dbce);
    _0x5c12a3(document.querySelector("[data-channel=\"" + _0x46dbce + "\"]"), false, 0);
    _0x35e755();
  }
  function _0x54221b(_0x4018ee) {
    _0x25e6ac.delete(_0x4018ee);
    _0x46a02a.delete(_0x4018ee);
    _0x5c12a3(document.querySelector("[data-conversation-id=\"" + _0x4018ee + "\"]"), false, 0);
    _0x35e755();
  }
  function _0xed7d05(_0x41b385) {
    const _0x382bac = _0x119f13(_0x41b385, 80).split(/\s+/).filter(Boolean);
    if (!_0x382bac.length) {
      return "A";
    }
    return (_0x382bac.length > 1 ? _0x382bac[0][0] + _0x382bac[1][0] : _0x382bac[0].slice(0, 2)).toUpperCase();
  }
  function _0x36f467(_0x2d6f09, _0x109f14 = "") {
    return window.PortalAccount?.avatarUrl?.(_0x2d6f09, _0x109f14) || "https://api.dicebear.com/10.x/blobs/svg?seed=" + encodeURIComponent(_0x109f14 || "Alasis");
  }
  function _0x12d1bf(_0x1de8ab, _0x4f5d8c = "member-avatar", _0x7e53f3 = "") {
    const _0x1551d8 = document.createElement("span");
    _0x1551d8.className = _0x4f5d8c;
    const _0x57f8f6 = _0x4f5d8c === "chat-notification-avatar";
    if (_0x57f8f6) {
      Object.assign(_0x1551d8.style, {
        display: "block",
        position: "relative",
        flex: "0 0 34px",
        width: "34px",
        minWidth: "34px",
        maxWidth: "34px",
        height: "34px",
        minHeight: "34px",
        maxHeight: "34px",
        overflow: "hidden",
        borderRadius: "50%"
      });
    }
    const _0x369b01 = document.createElement("span");
    _0x369b01.className = "avatar-clip";
    const _0xb77607 = document.createElement("span");
    _0xb77607.className = "avatar-fallback";
    _0xb77607.textContent = _0xed7d05(_0x1de8ab);
    const _0x5e252f = document.createElement("img");
    _0x5e252f.className = "avatar-img";
    _0x5e252f.alt = "";
    _0x5e252f.loading = "lazy";
    _0x5e252f.referrerPolicy = "no-referrer";
    _0x5e252f.src = _0x7e53f3 || _0x36f467(null, _0x1de8ab);
    if (_0x57f8f6) {
      Object.assign(_0x369b01.style, {
        position: "absolute",
        inset: "0",
        display: "block",
        width: "34px",
        height: "34px",
        overflow: "hidden",
        borderRadius: "50%"
      });
      Object.assign(_0x5e252f.style, {
        position: "absolute",
        inset: "0",
        display: "block",
        width: "34px",
        height: "34px",
        maxWidth: "34px",
        maxHeight: "34px",
        objectFit: "cover"
      });
      Object.assign(_0xb77607.style, {
        position: "absolute",
        inset: "0",
        width: "34px",
        height: "34px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      });
    }
    _0x5e252f.addEventListener("error", () => _0x5e252f.remove(), {
      once: true
    });
    _0x369b01.append(_0xb77607, _0x5e252f);
    _0x1551d8.appendChild(_0x369b01);
    return _0x1551d8;
  }
  function _0x5f7272(_0xc708ab) {
    const _0x2f97eb = _0x31662a("chat-error");
    if (!_0x2f97eb) {
      return;
    }
    _0x2f97eb.textContent = _0xc708ab || "";
    _0x2f97eb.hidden = !_0xc708ab;
  }
  function _0x2dda04() {
    return !_0x5031a0.get(_0x23498c)?.staff_only || _0x1d1616();
  }
  function _0x140faf() {
    const _0x11d1ba = _0x31662a("chat-input");
    if (!_0x11d1ba) {
      return;
    }
    if (_0x1d1616()) {
      _0x11d1ba.removeAttribute("maxlength");
    } else {
      _0x11d1ba.setAttribute("maxlength", _0x3d1ddc ? "2000" : "1000");
    }
  }
  function _0xdd6fe4() {
    const _0x251dc8 = _0x31662a("chat-input");
    const _0x2ac1e6 = _0x31662a("chat-send");
    const _0xeb3f9a = _0x31662a("chat-emoji-toggle");
    const _0x319654 = _0x31662a("chat-composer-lock");
    const _0x26b417 = !_0x3d1ddc && !_0x2dda04();
    if (_0x251dc8) {
      _0x251dc8.disabled = _0x26b417;
      _0x251dc8.placeholder = _0x26b417 ? "Only moderators and staff can post here" : _0x3d1ddc ? "Message " + (_0x3d1ddc.member?.name || "user") : "Message #" + _0x23498c;
    }
    if (_0xeb3f9a) {
      _0xeb3f9a.disabled = _0x26b417;
    }
    if (_0x319654) {
      _0x319654.hidden = !_0x26b417;
    }
    return _0x26b417;
  }
  function _0x543418() {
    const _0x12925c = _0x3d1ddc || _0x1d1616() ? 0 : Math.max(0, _0x8a5c56 - Date.now());
    const _0x35ee7b = _0x31662a("chat-slowmode");
    const _0x440d6a = _0x31662a("chat-send");
    const _0x24efe6 = _0x31662a("chat-input");
    if (_0x35ee7b) {
      _0x35ee7b.hidden = _0x12925c <= 0;
      _0x35ee7b.textContent = _0x12925c > 0 ? "Slowmode · " + Math.ceil(_0x12925c / 1000) + "s" : "";
    }
    const _0x24a4b9 = _0xdd6fe4();
    _0x140faf();
    if (_0x440d6a) {
      _0x440d6a.disabled = _0x24a4b9 || !_0x24efe6?.value.trim() || _0x4d6e63 || _0x12925c > 0;
    }
    if (_0x12925c > 0 && !_0x455394) {
      _0x455394 = window.setInterval(() => {
        if (Date.now() >= _0x8a5c56) {
          window.clearInterval(_0x455394);
          _0x455394 = null;
        }
        _0x543418();
      }, 200);
    } else if (_0x12925c <= 0 && _0x455394) {
      window.clearInterval(_0x455394);
      _0x455394 = null;
    }
  }
  async function _0x2bb8ce(_0x1a0a68) {
    if (_0x1d1616()) {
      _0x8a5c56 = 0;
      _0x543418();
      return;
    }
    try {
      const {
        data: _0x35f4d9,
        error: _0x2d3622
      } = await _0x4af781.from("alasis_chat_messages").select("created_at").eq("user_id", _0x1a0a68).order("created_at", {
        ascending: false
      }).limit(1).maybeSingle();
      if (_0x2d3622) {
        throw _0x2d3622;
      }
      _0x8a5c56 = _0x35f4d9?.created_at ? new Date(_0x35f4d9.created_at).getTime() + 5000 : 0;
    } catch (_0x3b4cf4) {
      console.warn("[Alasis chat] Could not sync slowmode state:", _0x3b4cf4);
      _0x8a5c56 = 0;
    }
    _0x543418();
  }
  function _0x4922ad(_0x1ea368) {
    const _0x2ffba6 = new Date(_0x1ea368);
    if (Number.isNaN(_0x2ffba6.getTime())) {
      return "";
    }
    const _0x532403 = new Date();
    const _0x382159 = new Date(_0x532403.getFullYear(), _0x532403.getMonth(), _0x532403.getDate());
    const _0x330723 = new Date(_0x382159);
    _0x330723.setDate(_0x330723.getDate() - 1);
    const _0x283d6e = new Date(_0x2ffba6.getFullYear(), _0x2ffba6.getMonth(), _0x2ffba6.getDate());
    const _0x1ba985 = _0x2ffba6.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
    if (_0x283d6e.getTime() === _0x382159.getTime()) {
      return _0x1ba985;
    }
    if (_0x283d6e.getTime() === _0x330723.getTime()) {
      return "yesterday at " + _0x1ba985;
    }
    const _0xbb3180 = _0x2ffba6.toLocaleDateString("en-US", {
      month: "2-digit",
      day: "2-digit",
      year: "2-digit"
    });
    return _0xbb3180 + " at " + _0x1ba985;
  }
  function _0x4f0191() {
    const _0x59dd75 = _0x31662a("chat-typing-indicator");
    if (!_0x59dd75) {
      return;
    }
    const _0x43f2d9 = Date.now();
    for (const [_0x7ba9af, _0x2bee49] of _0x1118d4) {
      const _0x507d06 = _0x3d1ddc ? _0x2bee49.conversation_id === _0x3d1ddc.id : !_0x2bee49.conversation_id && _0x2bee49.channel === _0x23498c;
      if (_0x2bee49.expiresAt <= _0x43f2d9 || !_0x507d06) {
        _0x1118d4.delete(_0x7ba9af);
      }
    }
    const _0xf90094 = [..._0x1118d4.values()].filter(_0xacf141 => _0x3d1ddc ? _0xacf141.conversation_id === _0x3d1ddc.id : !_0xacf141.conversation_id && _0xacf141.channel === _0x23498c);
    if (!_0xf90094.length) {
      _0x59dd75.hidden = true;
      _0x59dd75.textContent = "";
      return;
    }
    const _0x675ab7 = _0xf90094.slice(0, 3).map(_0x3e5723 => _0x3e5723.username);
    let _0x4ca443;
    if (_0x675ab7.length === 1) {
      _0x4ca443 = _0x675ab7[0] + " is typing";
    } else if (_0x675ab7.length === 2) {
      _0x4ca443 = _0x675ab7[0] + " and " + _0x675ab7[1] + " are typing";
    } else if (_0x675ab7.length === 3) {
      _0x4ca443 = _0x675ab7[0] + ", " + _0x675ab7[1] + ", and " + _0x675ab7[2] + " are typing";
    } else {
      _0x4ca443 = _0x675ab7[0] + ", " + _0x675ab7[1] + ", and " + (_0xf90094.length - 2) + " others are typing";
    }
    _0x59dd75.replaceChildren();
    const _0x5a9b2d = document.createElement("span");
    _0x5a9b2d.className = "typing-dots";
    _0x5a9b2d.setAttribute("aria-hidden", "true");
    _0x5a9b2d.append(document.createElement("i"), document.createElement("i"), document.createElement("i"));
    const _0x245561 = document.createElement("span");
    _0x245561.textContent = _0x4ca443 + "…";
    _0x59dd75.append(_0x5a9b2d, _0x245561);
    _0x59dd75.hidden = false;
  }
  function _0x22ef85(_0x117fc7) {
    if (!_0x117fc7 || _0x117fc7.user_id === _0x75cc4b?.id || !_0x117fc7.user_id) {
      return;
    }
    const _0x7754ff = _0x3d1ddc ? _0x117fc7.conversation_id === _0x3d1ddc.id : !_0x117fc7.conversation_id && _0x117fc7.channel === _0x23498c;
    const _0xb3ca8a = _0x117fc7.user_id;
    const _0x3e2619 = _0x5ac5a1.get(_0xb3ca8a);
    if (_0x3e2619) {
      window.clearTimeout(_0x3e2619);
    }
    if (!_0x7754ff || !_0x117fc7.typing) {
      _0x1118d4.delete(_0xb3ca8a);
      _0x5ac5a1.delete(_0xb3ca8a);
      _0x4f0191();
      return;
    }
    _0x1118d4.set(_0xb3ca8a, {
      username: _0x119f13(_0x117fc7.username || "Someone", 40),
      channel: _0x117fc7.channel || null,
      conversation_id: _0x117fc7.conversation_id || null,
      expiresAt: Date.now() + 4500
    });
    const _0xd7bc35 = window.setTimeout(() => {
      _0x1118d4.delete(_0xb3ca8a);
      _0x5ac5a1.delete(_0xb3ca8a);
      _0x4f0191();
    }, 4600);
    _0x5ac5a1.set(_0xb3ca8a, _0xd7bc35);
    _0x4f0191();
  }
  function _0x25672c(_0x1166df) {
    const _0x3079be = _0x3d1ddc ? _0x320b67 : _0x2f981e;
    if (!_0x3079be || !_0x75cc4b) {
      return;
    }
    _0x3079be.send({
      type: "broadcast",
      event: "typing",
      payload: {
        user_id: _0x75cc4b.id,
        username: _0x52fef4(_0x75cc4b),
        channel: _0x3d1ddc ? null : _0x23498c,
        conversation_id: _0x3d1ddc?.id || null,
        typing: Boolean(_0x1166df)
      }
    }).catch(() => {});
  }
  function _0x58545a() {
    if (_0x49c624) {
      window.clearTimeout(_0x49c624);
    }
    _0x49c624 = null;
    if (_0x177973) {
      _0x25672c(false);
    }
    _0x177973 = 0;
  }
  function _0x4a9e90() {
    const _0x1c85a2 = _0x31662a("chat-input");
    if (!_0x75cc4b || !_0x1c85a2?.value.trim() || (_0x3d1ddc ? !_0x320b67 : !_0x2f981e)) {
      _0x58545a();
      return;
    }
    const _0x34164b = Date.now();
    if (!_0x177973 || _0x34164b - _0x177973 > 2500) {
      _0x25672c(true);
      _0x177973 = _0x34164b;
    }
    if (_0x49c624) {
      window.clearTimeout(_0x49c624);
    }
    _0x49c624 = window.setTimeout(_0x58545a, 2200);
  }
  function _0x9adba6() {
    _0x58545a();
    if (_0x5c3185) {
      window.clearInterval(_0x5c3185);
    }
    _0x5c3185 = null;
    if (!_0x4af781) {
      return;
    }
    if (_0x2f981e) {
      _0x4af781.removeChannel(_0x2f981e);
    }
    if (_0x320b67) {
      _0x4af781.removeChannel(_0x320b67);
    }
    if (_0x4dea4e) {
      _0x4af781.removeChannel(_0x4dea4e);
    }
    _0x320b67 = null;
    _0x4dea4e = null;
    window.removeEventListener("alasis-presence-change", _0xa5abe);
    for (const _0x529b4b of _0x5ac5a1.values()) {
      window.clearTimeout(_0x529b4b);
    }
    _0x5ac5a1.clear();
    _0x1118d4.clear();
    _0x4f0191();
    _0x2f981e = null;
  }
  function _0x56fcd3(_0x2727c0 = "") {
    const _0x298284 = _0x31662a("chat-room");
    const _0x2cf5ac = _0x31662a("chat-auth-screen");
    if (_0x298284) {
      _0x298284.hidden = true;
    }
    if (_0x2cf5ac) {
      _0x2cf5ac.hidden = false;
    }
    _0x75cc4b = null;
    _0x3d1ddc = null;
    _0xa5abe();
    _0x5ae505 = [];
    _0x2ab3a9 = null;
    if (_0x7ae6e4) {
      _0x7ae6e4.hidden = true;
    }
    _0x5b4e97 = [];
    _0x52b5cb++;
    _0x242231 = null;
    _0x8a5c56 = 0;
    if (_0x455394) {
      window.clearInterval(_0x455394);
    }
    _0x455394 = null;
    _0x9adba6();
    _0x543418();
    _0x5f7272(_0x2727c0);
  }
  function _0x5078e4(_0x2d49b5) {
    _0x75cc4b = _0x2d49b5;
    const _0x2e8366 = _0x31662a("chat-room");
    const _0x303ca1 = _0x31662a("chat-auth-screen");
    if (_0x303ca1) {
      _0x303ca1.hidden = true;
    }
    if (_0x2e8366) {
      _0x2e8366.hidden = false;
    }
    const _0x270eb1 = _0x52fef4(_0x2d49b5);
    const _0x3d02e4 = _0x1d36c5(_0x2d49b5);
    const _0x7ccc6b = _0x31662a("chat-user-name");
    const _0x445eab = _0x31662a("chat-user-handle");
    const _0x2294f5 = _0x31662a("chat-user-avatar");
    if (_0x7ccc6b) {
      _0x7ccc6b.textContent = _0x270eb1;
    }
    if (_0x445eab) {
      _0x445eab.textContent = _0x3d02e4 ? "@" + _0x3d02e4 : _0x2d49b5.email || "";
    }
    if (_0x2294f5) {
      const _0xba67b6 = document.createElement("span");
      _0xba67b6.className = "sidebar-user-dot";
      _0x2294f5.replaceChildren(_0x12d1bf(_0x270eb1, "sidebar-user-avatar", _0x36f467(_0x2d49b5, _0x270eb1)), _0xba67b6);
    }
    _0x35cd84(_0x2d49b5).catch(_0x3aa589 => {
      _0x242231 = null;
      _0x5f7272(_0x3aa589?.message || "Chat could not be loaded.");
    });
  }
  function _0xccf363() {
    const _0x34dca1 = _0x31662a("chat-search-input");
    _0x257aff = String(_0x34dca1?.value || "").trim().toLowerCase();
    _0x516313(true);
  }
  function _0x595e82(_0x60e3ad, _0x176b83 = {}) {
    const _0x1bea1d = _0x84f454.find(_0x219365 => _0x219365.id === _0x60e3ad) || {};
    if (_0x75cc4b?.id === _0x60e3ad) {
      const _0x11883d = _0x2d5b8e(_0x75cc4b);
      return {
        ..._0x1bea1d,
        ..._0x176b83,
        id: _0x60e3ad,
        name: _0x52fef4(_0x75cc4b),
        handle: _0x1d36c5(_0x75cc4b),
        avatar_url: _0x36f467(_0x75cc4b),
        bio: _0x119f13(_0x11883d.bio || _0x11883d.description || _0x1bea1d.bio || "", 160),
        created_at: _0x75cc4b.created_at || _0x1bea1d.created_at || null
      };
    }
    const _0x1f82ac = {
      ..._0x1bea1d,
      ..._0x176b83
    };
    _0x1f82ac.id = _0x60e3ad;
    return _0x1f82ac;
  }
  function _0x5a845b(_0x57012f, _0x1c09ac = {}) {
    if (!_0x57012f) {
      return;
    }
    const _0x5ebec9 = _0x595e82(_0x57012f, _0x1c09ac);
    const _0x49c7dc = _0x31662a("chat-profile-overlay");
    const _0x157dd8 = _0x31662a("chat-profile-avatar");
    const _0x23cc79 = _0x31662a("chat-profile-name");
    const _0x5e0ef0 = _0x31662a("chat-profile-handle");
    const _0x39a448 = _0x31662a("chat-profile-bio");
    const _0x14449f = _0x31662a("chat-profile-joined");
    if (!_0x49c7dc || !_0x157dd8 || !_0x23cc79 || !_0x5e0ef0 || !_0x39a448 || !_0x14449f) {
      return;
    }
    _0x23cc79.textContent = _0x119f13(_0x5ebec9.name || "Alasis user", 40);
    _0x5e0ef0.textContent = _0x5ebec9.handle ? "@" + _0x119f13(_0x5ebec9.handle, 24) : "Alasis member";
    _0x39a448.textContent = _0x119f13(_0x5ebec9.bio || _0x5ebec9.description || "", 160) || "This user hasn't added a description yet.";
    const _0x19ca7a = _0x5ebec9.created_at || _0x5ebec9.joined_at;
    const _0x290166 = _0x19ca7a ? new Date(_0x19ca7a) : null;
    _0x14449f.textContent = _0x290166 && !Number.isNaN(_0x290166.getTime()) ? "Joined " + _0x290166.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric"
    }) : "Join date unavailable";
    _0x157dd8.replaceChildren(_0x12d1bf(_0x23cc79.textContent, "chat-profile-avatar-icon", _0x5ebec9.avatar_url || ""));
    _0x2c6bce = _0x57012f;
    const _0xade4a3 = _0x31662a("chat-profile-message");
    if (_0xade4a3) {
      _0xade4a3.hidden = _0x57012f === _0x75cc4b?.id;
    }
    _0x49c7dc.hidden = false;
    _0x31662a("chat-profile-close")?.focus();
  }
  function _0x972739() {
    const _0x53cdbc = _0x31662a("chat-profile-overlay");
    if (_0x53cdbc) {
      _0x53cdbc.hidden = true;
    }
  }
  const _0x2e5a21 = "BF5Hk9S1LyNvCBVCBBWKZ_m5QoHcMZttmZxwAMy_iEdpLdz1fAJCTPiWNh1tvx3aX0vfA3t6rnAVY2na61orPwA";
  function _0x26d71e(_0x2828bb) {
    const _0x276674 = _0x2828bb.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - _0x2828bb.length % 4) % 4);
    return Uint8Array.from(atob(_0x276674), _0x3e67de => _0x3e67de.charCodeAt(0));
  }
  async function _0x3fd55d() {
    if (!_0x75cc4b || !_0x4af781 || !("serviceWorker" in navigator) || !("PushManager" in window) || !("Notification" in window) || Notification.permission !== "granted") {
      return false;
    }
    try {
      const _0x3bf7a6 = await navigator.serviceWorker.ready;
      let _0x4596f8 = await _0x3bf7a6.pushManager.getSubscription();
      if (!_0x4596f8) {
        _0x4596f8 = await _0x3bf7a6.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: _0x26d71e(_0x2e5a21)
        });
      }
      const {
        error: _0x363dd2
      } = await _0x4af781.from("alasis_push_subscriptions").upsert({
        user_id: _0x75cc4b.id,
        endpoint: _0x4596f8.endpoint,
        subscription: _0x4596f8.toJSON(),
        updated_at: new Date().toISOString()
      }, {
        onConflict: "endpoint"
      });
      if (_0x363dd2) {
        throw _0x363dd2;
      }
      return true;
    } catch (_0x3b6854) {
      console.warn("[Alasis chat] Push notifications could not be enabled:", _0x3b6854);
      return false;
    }
  }
  function _0x17b14a() {
    let _0x58ef5d = _0x31662a("chat-notifications");
    if (!_0x58ef5d) {
      _0x58ef5d = document.createElement("div");
      _0x58ef5d.id = "chat-notifications";
      _0x58ef5d.className = "chat-notifications";
      _0x58ef5d.setAttribute("aria-live", "polite");
      _0x58ef5d.setAttribute("aria-relevant", "additions");
      document.body.appendChild(_0x58ef5d);
    }
    return _0x58ef5d;
  }
  function _0x5b0c1c(_0x52ba61, _0x1d4fd8) {
    const _0x52ac1e = _0x17b14a();
    const _0x2f4b2f = _0x84f454.find(_0xb4b50a => _0xb4b50a.id === _0x52ba61.user_id) || {};
    const _0xd9e1a4 = Object.values(window.PortalAccount?.getPresenceState?.() || {}).flat().find(_0x3cfc25 => _0x3cfc25?.user_id === _0x52ba61.user_id) || {};
    const _0x34c5ea = _0x119f13(_0x52ba61.username || _0x2f4b2f.name || "Alasis user", 40);
    const _0x35ed13 = document.createElement("button");
    _0x35ed13.type = "button";
    _0x35ed13.className = "chat-notification-toast";
    const _0xfcedca = {
      mention: "mentioned you",
      everyone: "pinged everyone",
      here: "pinged everyone online",
      reply: "replied to you",
      dm: "sent you a direct message"
    }[_0x1d4fd8] || "sent a notification";
    _0x35ed13.setAttribute("aria-label", _0x34c5ea + " " + _0xfcedca);
    const _0xf6d281 = _0x12d1bf(_0x34c5ea, "chat-notification-avatar", _0x2f4b2f.avatar_url || _0xd9e1a4.avatar_url || "");
    const _0x457173 = document.createElement("span");
    _0x457173.className = "chat-notification-content";
    const _0x104c57 = document.createElement("span");
    _0x104c57.className = "chat-notification-heading";
    _0x104c57.textContent = _0x34c5ea;
    const _0x18b23f = document.createElement("span");
    _0x18b23f.className = "chat-notification-detail";
    _0x18b23f.textContent = {
      mention: "mentioned you",
      everyone: "pinged everyone",
      here: "pinged everyone online",
      reply: "replied to you",
      dm: "sent you a direct message"
    }[_0x1d4fd8] || "mentioned you";
    const _0x3bc85c = document.createElement("span");
    _0x3bc85c.className = "chat-notification-message";
    _0x3bc85c.textContent = _0x119f13(_0x52ba61.content, 180);
    _0x457173.append(_0x104c57, _0x18b23f, _0x3bc85c);
    const _0x41e146 = document.createElement("span");
    _0x41e146.className = "chat-notification-dismiss";
    _0x41e146.textContent = "×";
    _0x35ed13.append(_0xf6d281, _0x457173, _0x41e146);
    _0x35ed13.addEventListener("click", () => {
      _0x35ed13.remove();
      if (_0x1d4fd8 === "dm" && _0x52ba61.conversation_id) {
        _0x4bb046(_0x52ba61).catch(_0x20a1ba => _0x5f7272(_0x20a1ba?.message || "Could not open this DM."));
        return;
      }
      const _0x2b9bdf = _0x45052f.includes(_0x52ba61.channel) ? _0x52ba61.channel : _0x23498c;
      if (_0x2b9bdf !== _0x23498c) {
        _0x840f58(_0x2b9bdf).then(() => {
          window.setTimeout(() => _0x446426(_0x52ba61.id), 80);
        });
      } else {
        _0x446426(_0x52ba61.id);
      }
    });
    _0x52ac1e.appendChild(_0x35ed13);
    const _0x3035ea = window.setTimeout(() => _0x35ed13.remove(), 6500);
    _0x35ed13.addEventListener("remove", () => window.clearTimeout(_0x3035ea), {
      once: true
    });
    while (_0x52ac1e.children.length > 4) {
      _0x52ac1e.firstElementChild.remove();
    }
  }
  async function _0x4bb046(_0x47c89f) {
    if (!_0x47c89f?.conversation_id || !_0x4af781) {
      return;
    }
    const {
      data: _0x577338,
      error: _0x30ec1a
    } = await _0x4af781.from("alasis_dm_conversations").select("id,user_one,user_two,created_at,is_group,group_name,group_avatar_url,created_by").eq("id", _0x47c89f.conversation_id).eq("is_group", false).maybeSingle();
    if (_0x30ec1a) {
      throw _0x30ec1a;
    }
    if (!_0x577338) {
      return;
    }
    const {
      data: _0x53028b,
      error: _0x5c165f
    } = await _0x4af781.from("alasis_dm_conversation_members").select("conversation_id").eq("conversation_id", _0x577338.id).eq("user_id", _0x75cc4b.id).maybeSingle();
    if (_0x5c165f) {
      throw _0x5c165f;
    }
    if (!_0x53028b) {
      return;
    }
    _0x30f849.delete(_0x577338.id);
    _0x4c3432();
    await _0x361c34(_0x577338, _0x2f456f(_0x47c89f.sender_id));
    await _0x30065f();
  }
  async function _0x590c5b(_0x50c1b8) {
    if (!_0x75cc4b || !_0x50c1b8?.conversation_id || !_0x4af781) {
      return;
    }
    try {
      const {
        data: _0x3dcb36,
        error: _0x1908a7
      } = await _0x4af781.from("alasis_dm_conversations").select("id,is_group").eq("id", _0x50c1b8.conversation_id).maybeSingle();
      if (_0x1908a7) {
        throw _0x1908a7;
      }
      if (!_0x3dcb36) {
        return;
      }
      const {
        data: _0x109489,
        error: _0x55c18d
      } = await _0x4af781.from("alasis_dm_conversation_members").select("conversation_id").eq("conversation_id", _0x50c1b8.conversation_id).eq("user_id", _0x75cc4b.id).maybeSingle();
      if (_0x55c18d) {
        throw _0x55c18d;
      }
      if (!_0x109489) {
        return;
      }
      _0x30f849.delete(_0x50c1b8.conversation_id);
      _0x4c3432();
      if (_0x50c1b8.sender_id !== _0x75cc4b.id) {
        _0x40edd5(_0x50c1b8, _0x50c1b8.conversation_id);
      }
      if (!_0x3dcb36.is_group && _0x50c1b8.sender_id !== _0x75cc4b.id) {
        _0x5b0c1c({
          ..._0x50c1b8,
          user_id: _0x50c1b8.sender_id,
          content: _0x50c1b8.content || "Sent an attachment"
        }, "dm");
      }
      _0x30065f().catch(() => {});
    } catch (_0x2a845c) {
      console.warn("[Alasis chat] DM activity could not be processed:", _0x2a845c);
    }
  }
  async function _0x2f4e14(_0x15bf63) {
    if (!_0x75cc4b || !_0x15bf63 || _0x15bf63.user_id === _0x75cc4b.id) {
      return;
    }
    const _0x14f77d = String(_0x15bf63.content || "");
    if (/(^|[^a-z0-9_])@everyone(?=$|[^a-z0-9_])/i.test(_0x14f77d)) {
      _0x5b0c1c(_0x15bf63, "everyone");
      return;
    }
    if (/(^|[^a-z0-9_])@here(?=$|[^a-z0-9_])/i.test(_0x14f77d)) {
      _0x5b0c1c(_0x15bf63, "here");
      return;
    }
    const _0x4d9da2 = _0x1d36c5(_0x75cc4b);
    if (_0x4d9da2) {
      const _0xb71308 = new RegExp("(^|[^a-z0-9_])@" + _0x4d9da2.toLowerCase() + "(?=$|[^a-z0-9_])", "i");
      if (_0xb71308.test(String(_0x15bf63.content || ""))) {
        _0x5b0c1c(_0x15bf63, "mention");
        return;
      }
    }
    if (!_0x15bf63.reply_to || !_0x4af781) {
      return;
    }
    let _0x115e00 = _0x5b4e97.find(_0x2c7847 => _0x2c7847.id === _0x15bf63.reply_to);
    if (!_0x115e00) {
      try {
        const {
          data: _0x597fcd,
          error: _0x170ab0
        } = await _0x4af781.from("alasis_chat_messages").select("id,user_id").eq("id", _0x15bf63.reply_to).maybeSingle();
        if (_0x170ab0) {
          throw _0x170ab0;
        }
        _0x115e00 = _0x597fcd;
      } catch (_0x2e412a) {
        console.warn("[Alasis chat] Could not check reply notification:", _0x2e412a);
      }
    }
    if (_0x115e00?.user_id === _0x75cc4b.id) {
      _0x5b0c1c(_0x15bf63, "reply");
    }
  }
  function _0xbbe14(_0x3f0b0b, _0x36391f) {
    const _0x46fd37 = String(_0x36391f || "");
    const _0x9b4c73 = /!\[[^\]]*\]\(https:\/\/[^\s)]+\)|\*\*[^*\n]+\*\*|__[^_\n]+__|~~[^~\n]+~~|`[^`\n]+`|\*[^*\n]+\*|_[^_\n]+_|\[[^\]]+\]\(https?:\/\/[^\s)]+\)|@(everyone|here)\b|@([a-z0-9_]{3,24})/gi;
    let _0x544eca = 0;
    let _0x12e064;
    while (_0x12e064 = _0x9b4c73.exec(_0x46fd37)) {
      if (_0x12e064.index > _0x544eca) {
        _0x3f0b0b.appendChild(document.createTextNode(_0x46fd37.slice(_0x544eca, _0x12e064.index)));
      }
      const _0x19a207 = _0x12e064[0];
      let _0x56f748 = null;
      if (_0x19a207.startsWith("![")) {
        const _0xf87f33 = _0x19a207.match(/^!\[([^\]]*)\]\((https:\/\/[^\s)]+)\)$/);
        if (_0xf87f33 && /^https:\/\/(media\.tenor\.com|media\.giphy\.com|media\.klipy\.com|klipy\.com)\//i.test(_0xf87f33[2])) {
          _0x56f748 = document.createElement("img");
          _0x56f748.className = "msg-gif";
          _0x56f748.alt = _0xf87f33[1] || "GIF";
          _0x56f748.loading = "lazy";
          _0x56f748.src = _0xf87f33[2];
        }
      } else if (_0x19a207.startsWith("`")) {
        _0x56f748 = document.createElement("code");
        _0x56f748.textContent = _0x19a207.slice(1, -1);
      } else if (_0x19a207.startsWith("**") || _0x19a207.startsWith("__")) {
        _0x56f748 = document.createElement("strong");
        _0xbbe14(_0x56f748, _0x19a207.slice(2, -2));
      } else if (_0x19a207.startsWith("~~")) {
        _0x56f748 = document.createElement("del");
        _0xbbe14(_0x56f748, _0x19a207.slice(2, -2));
      } else if (_0x19a207.startsWith("*") || _0x19a207.startsWith("_")) {
        _0x56f748 = document.createElement("em");
        _0xbbe14(_0x56f748, _0x19a207.slice(1, -1));
      } else if (_0x19a207.startsWith("[")) {
        const _0x1f2351 = _0x19a207.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
        if (_0x1f2351) {
          _0x56f748 = document.createElement("a");
          _0x56f748.textContent = _0x1f2351[1];
          _0x56f748.href = _0x1f2351[2];
          _0x56f748.target = "_blank";
          _0x56f748.rel = "noopener noreferrer";
        }
      } else if (_0x19a207.startsWith("@")) {
        const _0x2888be = _0x19a207.slice(1);
        _0x56f748 = document.createElement("span");
        _0x56f748.className = "md-mention";
        if (["everyone", "here"].includes(_0x2888be.toLowerCase())) {
          _0x56f748.classList.add("md-mention-" + _0x2888be.toLowerCase());
          _0x56f748.textContent = _0x19a207;
        } else {
          _0x56f748.textContent = _0x19a207;
          const _0x7dddf6 = _0x84f454.find(_0x42a7fd => String(_0x42a7fd.handle || "").toLowerCase() === _0x2888be.toLowerCase());
          if (_0x7dddf6) {
            _0x56f748.setAttribute("role", "button");
            _0x56f748.tabIndex = 0;
            _0x56f748.setAttribute("aria-label", "View " + (_0x7dddf6.name || _0x7dddf6.handle) + "'s profile");
            _0x56f748.addEventListener("click", () => _0x5a845b(_0x7dddf6.id));
            _0x56f748.addEventListener("keydown", _0x5e641c => {
              if (_0x5e641c.key === "Enter" || _0x5e641c.key === " ") {
                _0x5e641c.preventDefault();
                _0x5a845b(_0x7dddf6.id);
              }
            });
          }
        }
      }
      if (_0x56f748) {
        _0x3f0b0b.appendChild(_0x56f748);
      } else {
        _0x3f0b0b.appendChild(document.createTextNode(_0x19a207));
      }
      _0x544eca = _0x9b4c73.lastIndex;
    }
    if (_0x544eca < _0x46fd37.length) {
      _0x3f0b0b.appendChild(document.createTextNode(_0x46fd37.slice(_0x544eca)));
    }
  }
  function _0x197fac() {
    const _0x385d8e = String(navigator.language || "en").slice(0, 35);
    let _0x366e50 = _0x385d8e;
    try {
      _0x366e50 = new Intl.DisplayNames([_0x385d8e], {
        type: "language"
      }).of(_0x385d8e) || _0x385d8e;
    } catch {}
    return {
      locale: _0x385d8e,
      name: _0x366e50,
      language: _0x385d8e.split("-")[0].toLowerCase()
    };
  }
  function _0x5ec3be(_0x459898) {
    const _0x10b470 = String(_0x459898 || "").trim();
    if (_0x10b470.length < 3) {
      return null;
    }
    const _0x305f39 = _0x59a173 => (_0x10b470.match(_0x59a173) || []).length;
    if (_0x305f39(/\p{Script=Hiragana}|\p{Script=Katakana}/gu) > 0) {
      return "ja";
    }
    if (_0x305f39(/\p{Script=Hangul}/gu) > 0) {
      return "ko";
    }
    if (_0x305f39(/\p{Script=Han}/gu) >= 2) {
      return "zh";
    }
    if (_0x305f39(/\p{Script=Arabic}/gu) >= 2) {
      return "ar";
    }
    if (_0x305f39(/\p{Script=Hebrew}/gu) >= 2) {
      return "he";
    }
    if (_0x305f39(/\p{Script=Thai}/gu) >= 2) {
      return "th";
    }
    if (_0x305f39(/\p{Script=Devanagari}/gu) >= 2) {
      return "hi";
    }
    if (_0x305f39(/\p{Script=Greek}/gu) >= 2) {
      return "el";
    }
    const _0x31e5ab = _0x305f39(/\p{Script=Cyrillic}/gu);
    if (_0x31e5ab >= 3) {
      if (/[іїєґ]/i.test(_0x10b470)) {
        return "uk";
      } else {
        return "ru";
      }
    }
    const _0x2481f0 = _0x10b470.toLowerCase().match(/[\p{L}]{2,}/gu) || [];
    if (_0x2481f0.length < 2) {
      return null;
    }
    const _0x199364 = {
      en: "the be to of and a in that have i it for not on with he as you do at this but his by from they we say her she or an will my one all would there their",
      es: "el la los las un una unos unas y de que en por para con como es son estoy está esto pero muy hola gracias también",
      fr: "le la les un une des et de du que en est pour pas avec comme bonjour merci je tu nous vous mais très",
      de: "der die das ein eine und ist zu ich du wir sie nicht mit auf für von den dem wie hallo danke",
      pt: "o a os as um uma e de que em para com não como olá obrigado obrigada você vocês está muito",
      it: "il lo la gli le un una e di che in per con non come ciao grazie sono molto questo",
      nl: "de het een en van ik je niet is dat met voor hallo dankjewel"
    };
    let _0x59a449 = null;
    let _0xfe8e6e = 0;
    let _0x9bb115 = 0;
    for (const [_0x39edea, _0xad382] of Object.entries(_0x199364)) {
      const _0x5d4d5d = new Set(_0xad382.split(" "));
      const _0x4ea215 = _0x2481f0.reduce((_0x45897a, _0x27961c) => _0x45897a + (_0x5d4d5d.has(_0x27961c) ? 1 : 0), 0);
      if (_0x4ea215 > _0xfe8e6e) {
        _0x9bb115 = _0xfe8e6e;
        _0xfe8e6e = _0x4ea215;
        _0x59a449 = _0x39edea;
      } else if (_0x4ea215 > _0x9bb115) {
        _0x9bb115 = _0x4ea215;
      }
    }
    if (_0xfe8e6e >= 2 && _0xfe8e6e > _0x9bb115) {
      return _0x59a449;
    } else {
      return null;
    }
  }
  async function _0x184853(_0x2a71f8, _0x35fcc2, _0x186e1c) {
    const _0x18d7d0 = String(_0x2a71f8.content || "");
    const {
      locale: _0x32952a,
      name: _0x158cee
    } = _0x197fac();
    const _0x3941b1 = String(_0x2a71f8.id || "") + ":" + _0x32952a;
    if (_0x186e1c.hidden === false) {
      _0x186e1c.hidden = true;
      _0x35fcc2.textContent = "Translate to " + _0x158cee;
      return;
    }
    const _0x166257 = _0x52ace4.get(_0x3941b1);
    if (_0x166257) {
      _0x186e1c.textContent = _0x166257;
      _0x186e1c.hidden = false;
      _0x35fcc2.textContent = "Show original";
      return;
    }
    if (_0x453552.has(_0x3941b1)) {
      return;
    }
    if (!_0x18d7d0.trim()) {
      return;
    }
    _0x453552.add(_0x3941b1);
    _0x35fcc2.disabled = true;
    _0x35fcc2.textContent = "Translating…";
    try {
      const {
        data: _0x381fde,
        error: _0x57d5dc
      } = await _0x4af781.auth.getSession();
      if (_0x57d5dc) {
        throw _0x57d5dc;
      }
      const _0x31f1e0 = _0x381fde?.session?.access_token;
      if (!_0x31f1e0) {
        throw new Error("Please sign in again to translate messages.");
      }
      const _0xdac10e = {
        text: _0x18d7d0,
        target_language: _0x32952a
      };
      const _0x2337ae = await fetch("/api/ai/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + _0x31f1e0
        },
        body: JSON.stringify(_0xdac10e)
      });
      const _0xfaf035 = await _0x2337ae.json().catch(() => ({}));
      if (!_0x2337ae.ok) {
        throw new Error(_0xfaf035.error || "Translation failed.");
      }
      if (!_0xfaf035.translation) {
        throw new Error("No translation was returned.");
      }
      _0x52ace4.set(_0x3941b1, _0xfaf035.translation);
      _0x186e1c.textContent = _0xfaf035.translation;
      _0x186e1c.hidden = false;
      _0x35fcc2.textContent = "Show original";
    } catch (_0x455d2f) {
      _0x35fcc2.textContent = "Translation failed";
      _0x35fcc2.title = _0x455d2f?.message || "Translation failed";
    } finally {
      _0x453552.delete(_0x3941b1);
      _0x35fcc2.disabled = false;
    }
  }
  function _0x3765da(_0x2f3c7b, _0x19cdef) {
    const _0x289f90 = String(_0x19cdef || "").replace(/\r\n?/g, "\n").split("\n");
    let _0x30f798 = [];
    let _0xede4bd = null;
    let _0x34dc00 = null;
    const _0xe95b30 = () => {
      if (!_0x30f798.length) {
        return;
      }
      const _0x5d4f3b = document.createElement("p");
      _0x30f798.forEach((_0x24c75f, _0x3e35b0) => {
        if (_0x3e35b0) {
          _0x5d4f3b.appendChild(document.createElement("br"));
        }
        _0xbbe14(_0x5d4f3b, _0x24c75f);
      });
      _0x2f3c7b.appendChild(_0x5d4f3b);
      _0x30f798 = [];
    };
    const _0x3852d1 = () => {
      _0xede4bd = null;
    };
    const _0xb869ca = () => {
      if (!_0x34dc00) {
        return;
      }
      const _0x826137 = document.createElement("pre");
      const _0x5ddb8a = document.createElement("code");
      _0x5ddb8a.textContent = _0x34dc00.join("\n");
      _0x826137.appendChild(_0x5ddb8a);
      _0x2f3c7b.appendChild(_0x826137);
      _0x34dc00 = null;
    };
    for (const _0x40b264 of _0x289f90) {
      if (_0x34dc00) {
        if (/^\s*```/.test(_0x40b264)) {
          _0xb869ca();
        } else {
          _0x34dc00.push(_0x40b264);
        }
        continue;
      }
      if (/^\s*```/.test(_0x40b264)) {
        _0xe95b30();
        _0x3852d1();
        _0x34dc00 = [];
        continue;
      }
      if (!_0x40b264.trim()) {
        _0xe95b30();
        _0x3852d1();
        continue;
      }
      const _0x58828b = _0x40b264.match(/^\s{0,3}(#{1,3})\s+(.+)$/);
      if (_0x58828b) {
        _0xe95b30();
        _0x3852d1();
        const _0x57511d = document.createElement("h" + _0x58828b[1].length);
        _0xbbe14(_0x57511d, _0x58828b[2]);
        _0x2f3c7b.appendChild(_0x57511d);
        continue;
      }
      const _0x3b653e = _0x40b264.match(/^\s{0,3}>\s?(.*)$/);
      if (_0x3b653e) {
        _0xe95b30();
        _0x3852d1();
        const _0x2592d5 = document.createElement("blockquote");
        _0xbbe14(_0x2592d5, _0x3b653e[1]);
        _0x2f3c7b.appendChild(_0x2592d5);
        continue;
      }
      const _0x4f420f = _0x40b264.match(/^\s*[-*+]\s+(.+)$/);
      const _0x41dfb5 = _0x40b264.match(/^\s*\d+[.)]\s+(.+)$/);
      if (_0x4f420f || _0x41dfb5) {
        _0xe95b30();
        const _0x50e1ce = _0x4f420f ? "ul" : "ol";
        if (!_0xede4bd || _0xede4bd.tagName.toLowerCase() !== _0x50e1ce) {
          _0x3852d1();
          _0xede4bd = document.createElement(_0x50e1ce);
          _0x2f3c7b.appendChild(_0xede4bd);
        }
        const _0x290be1 = document.createElement("li");
        _0xbbe14(_0x290be1, (_0x4f420f || _0x41dfb5)[1]);
        _0xede4bd.appendChild(_0x290be1);
        continue;
      }
      _0x3852d1();
      _0x30f798.push(_0x40b264);
    }
    _0xe95b30();
    _0xb869ca();
  }
  function _0x11b433(_0x11555f) {
    if (!_0x11555f?.id) {
      return;
    }
    _0x916f4e = {
      id: _0x11555f.id,
      username: _0x11555f.user_id === _0x75cc4b?.id ? _0x52fef4(_0x75cc4b) : _0x119f13(_0x11555f.username || "Alasis user", 40),
      content: String(_0x11555f.content || "").slice(0, 180)
    };
    const _0x3aafe9 = _0x31662a("chat-reply-bar");
    const _0xc37571 = _0x31662a("chat-reply-label");
    if (_0xc37571) {
      _0xc37571.replaceChildren();
      const _0x10e94e = document.createElement("strong");
      _0x10e94e.textContent = _0x916f4e.username;
      _0xc37571.append("Replying to ", _0x10e94e, ": ", _0x916f4e.content);
    }
    if (_0x3aafe9) {
      _0x3aafe9.hidden = false;
    }
    _0x31662a("chat-input")?.focus();
  }
  function _0x1d0683() {
    _0x916f4e = null;
    const _0x2844f8 = _0x31662a("chat-reply-bar");
    if (_0x2844f8) {
      _0x2844f8.hidden = true;
    }
  }
  function _0x446426(_0x1c89de) {
    const _0xc5e811 = document.querySelector(".msg[data-id=\"" + CSS.escape(String(_0x1c89de)) + "\"]");
    if (_0xc5e811) {
      _0xc5e811.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
      _0xc5e811.classList.remove("msg-flash");
      requestAnimationFrame(() => _0xc5e811.classList.add("msg-flash"));
    }
  }
  function _0x598497() {
    const _0x5efec3 = _0x31662a("chat-mention-popup");
    if (_0x5efec3) {
      _0x5efec3.hidden = true;
    }
    _0x2d2d59 = null;
    _0x852df6 = 0;
  }
  function _0x2490ab(_0x4af3dd) {
    const _0x1adffa = _0x31662a("chat-input");
    if (!_0x1adffa || !_0x2d2d59) {
      return;
    }
    _0x1adffa.setRangeText("@" + _0x4af3dd + " ", _0x2d2d59.start, _0x2d2d59.end, "end");
    _0x598497();
    _0x1adffa.dispatchEvent(new Event("input", {
      bubbles: true
    }));
    _0x1adffa.focus();
  }
  function _0x30cfc9() {
    const _0x3b6248 = _0x31662a("chat-input");
    const _0x26924f = _0x31662a("chat-mention-popup");
    if (!_0x3b6248 || !_0x26924f) {
      return;
    }
    const _0x548606 = _0x3b6248.selectionStart ?? _0x3b6248.value.length;
    const _0x46f14c = _0x3b6248.value.slice(0, _0x548606);
    const _0x1ce5c9 = _0x46f14c.match(/(^|\s)@([a-z0-9_]{0,24})$/i);
    if (!_0x1ce5c9) {
      _0x598497();
      return;
    }
    const _0x11a53a = _0x1ce5c9[2].toLowerCase();
    const _0x112618 = _0x548606 - _0x1ce5c9[2].length - 1;
    const _0x4c2846 = _0x84f454.filter(_0xba7468 => {
      const _0x277a6c = _0x119f13(_0xba7468.handle || "", 24).toLowerCase();
      return _0x277a6c && _0x277a6c.startsWith(_0x11a53a);
    }).slice(0, 6);
    if (!_0x4c2846.length) {
      _0x598497();
      return;
    }
    const _0x4be814 = {
      start: _0x112618,
      end: _0x548606
    };
    _0x2d2d59 = _0x4be814;
    _0x852df6 = 0;
    _0x26924f.replaceChildren();
    const _0x4e307b = document.createElement("div");
    _0x4e307b.className = "mention-head";
    _0x4e307b.textContent = "Mention someone";
    _0x26924f.appendChild(_0x4e307b);
    _0x4c2846.forEach((_0x400b32, _0x1b1b87) => {
      const _0x58b786 = document.createElement("button");
      _0x58b786.type = "button";
      _0x58b786.className = "mention-option" + (_0x1b1b87 === 0 ? " active" : "");
      const _0x25d8bb = _0x12d1bf(_0x400b32.name || _0x400b32.handle, "mention-avatar", _0x400b32.avatar_url || "");
      const _0x5aae9a = document.createElement("span");
      _0x5aae9a.className = "mention-name";
      _0x5aae9a.textContent = _0x400b32.name || _0x400b32.handle;
      const _0x194da5 = document.createElement("span");
      _0x194da5.className = "mention-handle";
      _0x194da5.textContent = "@" + _0x400b32.handle;
      _0x58b786.append(_0x25d8bb, _0x5aae9a, _0x194da5);
      _0x58b786.addEventListener("mousedown", _0x5ad122 => _0x5ad122.preventDefault());
      _0x58b786.addEventListener("click", () => _0x2490ab(_0x400b32.handle));
      _0x26924f.appendChild(_0x58b786);
    });
    _0x26924f.hidden = false;
    window.NebulaIcons?.render(_0x26924f);
  }
  function _0x1383bf(_0x1b9d2e, _0x2798fe, _0x41da1c) {
    const _0x40ebad = Boolean(_0x3d1ddc && _0x1b9d2e?.conversation_id === _0x3d1ddc.id);
    const _0x1927cc = _0x40ebad ? _0x1b9d2e.sender_id === _0x75cc4b?.id : _0x1b9d2e?.user_id === _0x75cc4b?.id;
    if (!_0x1b9d2e?.id || !_0x4af781 || !_0x1927cc && (_0x40ebad || !_0x38c5d3())) {
      return;
    }
    const _0x5b028d = document.createElement("div");
    _0x5b028d.className = "msg-edit-wrap";
    const _0x2e993a = document.createElement("textarea");
    _0x2e993a.className = "msg-edit-input";
    if (!_0x1d1616()) {
      _0x2e993a.maxLength = 1000;
    }
    _0x2e993a.rows = Math.min(6, Math.max(2, String(_0x1b9d2e.content || "").split("\n").length));
    _0x2e993a.value = String(_0x1b9d2e.content || "");
    _0x2e993a.setAttribute("aria-label", "Edit your message");
    const _0x2d4707 = document.createElement("div");
    _0x2d4707.className = "msg-edit-controls";
    const _0x506b9e = document.createElement("button");
    _0x506b9e.type = "button";
    _0x506b9e.className = "msg-edit-save";
    _0x506b9e.textContent = "Save";
    const _0x4fd707 = document.createElement("button");
    _0x4fd707.type = "button";
    _0x4fd707.className = "msg-edit-cancel";
    _0x4fd707.textContent = "Cancel";
    _0x2d4707.append(_0x506b9e, _0x4fd707);
    _0x5b028d.append(_0x2e993a, _0x2d4707);
    _0x2798fe.replaceWith(_0x5b028d);
    _0x41da1c.hidden = true;
    _0x2e993a.focus();
    _0x2e993a.setSelectionRange(_0x2e993a.value.length, _0x2e993a.value.length);
    const _0x4633d9 = () => _0x40ebad ? _0x567f29() : _0x516313(true);
    _0x4fd707.addEventListener("click", _0x4633d9);
    _0x2e993a.addEventListener("keydown", _0x29fe7c => {
      if (_0x29fe7c.key === "Escape") {
        _0x29fe7c.preventDefault();
        _0x4633d9();
      } else if (_0x29fe7c.key === "Enter" && !_0x29fe7c.shiftKey) {
        _0x29fe7c.preventDefault();
        _0x506b9e.click();
      }
    });
    _0x506b9e.addEventListener("click", async () => {
      const _0x4421d8 = _0x2e993a.value.trim();
      if (!_0x4421d8) {
        _0x2e993a.focus();
        _0x5f7272("Messages cannot be empty.");
        return;
      }
      if (!_0x1d1616() && _0x4421d8.length > 1000) {
        _0x5f7272("Messages must be 1,000 characters or fewer.");
        return;
      }
      if (window.AlasisContentFilter?.isBlocked(_0x4421d8)) {
        _0x5f7272("That message contains language that is not allowed.");
        return;
      }
      _0x506b9e.disabled = true;
      _0x4fd707.disabled = true;
      _0x5f7272("");
      try {
        const _0x5195f7 = {
          content: _0x4421d8
        };
        const _0xfd0e8b = _0x4af781.from(_0x40ebad ? "alasis_dm_messages" : "alasis_chat_messages").update(_0x5195f7).eq("id", _0x1b9d2e.id);
        if (_0x40ebad) {
          _0xfd0e8b.eq("conversation_id", _0x3d1ddc.id);
        }
        const {
          data: _0x41dbe6,
          error: _0x5f2302
        } = await _0xfd0e8b.select(_0x40ebad ? "id,conversation_id,sender_id,username,content,created_at,edited_at,reply_to,reply_username,reply_content,attachments" : "id,channel,user_id,username,content,created_at,edited_at,reply_to,reply_username,reply_content,attachments").single();
        if (_0x5f2302) {
          throw _0x5f2302;
        }
        if (_0x40ebad) {
          _0x5ae505 = _0x5ae505.map(_0x5744e8 => _0x5744e8.id === _0x41dbe6.id ? _0x41dbe6 : _0x5744e8);
          _0x567f29();
        } else {
          _0x5b4e97 = _0x5b4e97.map(_0x42f23 => _0x42f23.id === _0x41dbe6.id ? _0x41dbe6 : _0x42f23);
          _0x516313(true);
        }
      } catch (_0x1cb65f) {
        _0x5f7272(_0x1cb65f?.message || "Your message could not be edited.");
        _0x506b9e.disabled = false;
        _0x4fd707.disabled = false;
      }
    });
  }
  async function _0x1fbb1b(_0x5a9981) {
    const _0x268375 = Boolean(_0x3d1ddc && _0x5a9981?.conversation_id === _0x3d1ddc.id);
    const _0xa680b4 = _0x268375 ? _0x5a9981.sender_id === _0x75cc4b?.id : _0x5a9981?.user_id === _0x75cc4b?.id;
    if (!_0x5a9981?.id || !_0x4af781 || !_0xa680b4 && (_0x268375 || !_0x38c5d3())) {
      return;
    }
    if (!window.confirm(_0xa680b4 ? "Delete this message?" : "Delete this member’s message?")) {
      return;
    }
    try {
      const _0x3f958c = _0x4af781.from(_0x268375 ? "alasis_dm_messages" : "alasis_chat_messages").delete().eq("id", _0x5a9981.id);
      if (_0x268375) {
        _0x3f958c.eq("conversation_id", _0x3d1ddc.id);
      }
      const {
        error: _0x4170d7
      } = await _0x3f958c;
      if (_0x4170d7) {
        throw _0x4170d7;
      }
      if (_0x268375) {
        _0x5ae505 = _0x5ae505.filter(_0x8884c3 => _0x8884c3.id !== _0x5a9981.id);
        _0x567f29();
      } else {
        _0x5b4e97 = _0x5b4e97.filter(_0x17f1b7 => _0x17f1b7.id !== _0x5a9981.id);
        _0x516313(true);
      }
    } catch (_0x502d6a) {
      _0x5f7272(_0x502d6a?.message || "Your message could not be deleted.");
    }
  }
  let _0x2ab3a9 = null;
  let _0x7ae6e4 = null;
  function _0x1d1616() {
    return ["owner", "admin", "moderator"].includes(_0x2ab3a9);
  }
  function _0x38c5d3() {
    return ["owner", "admin"].includes(_0x2ab3a9);
  }
  async function _0x49cc08() {
    if (!_0x4af781 || !_0x75cc4b) {
      return;
    }
    const {
      data: _0x4f21d9,
      error: _0x84a210
    } = await _0x4af781.from("alasis_chat_roles").select("role").eq("user_id", _0x75cc4b.id).maybeSingle();
    if (_0x84a210) {
      console.warn("[Alasis chat] Moderation role lookup failed:", _0x84a210);
      _0x2ab3a9 = null;
    } else {
      _0x2ab3a9 = String(_0x4f21d9?.role || "").toLowerCase();
    }
    window.AlasisContentFilter?.setOwnerBypass(_0x2ab3a9 === "owner");
    let _0x1e5b36 = _0x31662a("chat-moderation-toggle");
    if (!_0x1e5b36) {
      _0x1e5b36 = document.createElement("button");
      _0x1e5b36.id = "chat-moderation-toggle";
      _0x1e5b36.type = "button";
      _0x1e5b36.className = "room-head-tool";
      _0x1e5b36.title = "Moderation";
      _0x1e5b36.setAttribute("aria-label", "Open moderation");
      _0x1e5b36.innerHTML = "<span data-icon=\"shield-check\"></span>";
      _0x31662a("chat-room-actions")?.appendChild(_0x1e5b36);
      _0x1e5b36.addEventListener("click", _0x5732bd);
    }
    _0x1e5b36.hidden = !_0x1d1616();
    const _0x2ac549 = _0x31662a("chat-channel-create");
    if (_0x2ac549) {
      _0x2ac549.hidden = !_0x201a5d();
    }
    _0x140faf();
    _0x543418();
    window.NebulaIcons?.render(_0x1e5b36);
  }
  async function _0x489a94(_0x1b031d, _0x4c9402, _0x44446a, _0x3f9d52 = {}) {
    const {
      error: _0x2ecb40
    } = await _0x4af781.from("alasis_chat_moderation_log").insert({
      actor_id: _0x75cc4b.id,
      target_user_id: _0x1b031d || null,
      action: _0x4c9402,
      reason: _0x44446a || "",
      metadata: _0x3f9d52
    });
    if (_0x2ecb40) {
      throw _0x2ecb40;
    }
  }
  async function _0x8a22ac(_0x317625) {
    if (!_0x75cc4b || !_0x4af781 || !_0x317625?.id || _0x317625.user_id === _0x75cc4b.id) {
      return;
    }
    const _0x39c46a = window.prompt("Why are you reporting this message?")?.trim();
    if (!_0x39c46a) {
      return;
    }
    const _0x12678e = window.prompt("Additional details (optional):") || "";
    try {
      const {
        error: _0x48f6f7
      } = await _0x4af781.from("alasis_chat_reports").insert({
        reporter_id: _0x75cc4b.id,
        reported_user_id: _0x317625.user_id,
        message_id: _0x317625.id,
        reason: _0x119f13(_0x39c46a, 120),
        details: _0x119f13(_0x12678e, 1000)
      });
      if (_0x48f6f7) {
        throw _0x48f6f7;
      }
      _0x5f7272("Report submitted for moderator review.");
    } catch (_0x5443ba) {
      _0x5f7272(_0x5443ba?.message || "Your report could not be submitted.");
    }
  }
  function _0xf70056() {
    if (_0x7ae6e4) {
      return _0x7ae6e4;
    }
    _0x7ae6e4 = document.createElement("section");
    _0x7ae6e4.className = "chat-moderation-panel";
    _0x7ae6e4.id = "chat-moderation-panel";
    _0x7ae6e4.hidden = true;
    _0x7ae6e4.setAttribute("role", "dialog");
    _0x7ae6e4.setAttribute("aria-modal", "true");
    _0x7ae6e4.setAttribute("aria-label", "Chat moderation");
    const _0x143fe4 = document.createElement("header");
    _0x143fe4.className = "moderation-panel-head";
    const _0x97834b = document.createElement("strong");
    _0x97834b.textContent = "Moderation";
    const _0x4db56e = document.createElement("button");
    _0x4db56e.type = "button";
    _0x4db56e.className = "moderation-close";
    _0x4db56e.textContent = "×";
    _0x4db56e.setAttribute("aria-label", "Close moderation");
    _0x4db56e.addEventListener("click", () => {
      _0x7ae6e4.hidden = true;
    });
    _0x143fe4.append(_0x97834b, _0x4db56e);
    const _0x171e3f = document.createElement("div");
    _0x171e3f.className = "moderation-panel-content";
    _0x171e3f.id = "chat-moderation-content";
    _0x7ae6e4.append(_0x143fe4, _0x171e3f);
    _0x31662a("chat-room")?.appendChild(_0x7ae6e4);
    return _0x7ae6e4;
  }
  async function _0x5f3b5f(_0x3052e5, _0x3a3f6d, _0x15c367, _0x370a65 = 10) {
    if (!_0x1d1616() || !_0x3052e5 || _0x3052e5 === _0x75cc4b.id) {
      return;
    }
    if (!String(_0x15c367 || "").trim()) {
      _0x5f7272("Add a reason before applying this action.");
      return;
    }
    let _0x21e92f = null;
    if (_0x3a3f6d === "timeout") {
      if (!Number.isInteger(_0x370a65) || _0x370a65 < 1 || _0x370a65 > 10080) {
        _0x5f7272("Choose a timeout from 1 minute to 7 days.");
        return;
      }
      _0x21e92f = new Date(Date.now() + _0x370a65 * 60000).toISOString();
    }
    try {
      const _0x28a332 = await _0x131f83(_0x3052e5);
      const _0x13b486 = {
        moderator: 1,
        admin: 2,
        owner: 3
      };
      if (_0x28a332 && (_0x13b486[_0x28a332] || 0) >= (_0x13b486[_0x2ab3a9] || 0)) {
        _0x5f7272("You can't moderate a staff member with an equal or higher role.");
        return;
      }
      const {
        error: _0x211938
      } = await _0x4af781.from("alasis_chat_restrictions").insert({
        user_id: _0x3052e5,
        restriction_type: _0x3a3f6d,
        reason: _0x119f13(_0x15c367, 500),
        expires_at: _0x21e92f,
        created_by: _0x75cc4b.id,
        active: true
      });
      if (_0x211938) {
        throw _0x211938;
      }
      const _0x5d47b2 = {
        expires_at: _0x21e92f
      };
      await _0x489a94(_0x3052e5, _0x3a3f6d, _0x15c367, _0x5d47b2);
      await _0x5732bd();
    } catch (_0x1464d3) {
      _0x5f7272(_0x1464d3?.message || "The moderation action failed.");
    }
  }
  async function _0x5c638d(_0x577e1f, _0x48bb69) {
    try {
      const {
        error: _0x19ba96
      } = await _0x4af781.from("alasis_chat_reports").update({
        status: _0x48bb69,
        reviewed_by: _0x75cc4b.id,
        reviewed_at: new Date().toISOString()
      }).eq("id", _0x577e1f);
      if (_0x19ba96) {
        throw _0x19ba96;
      }
      const _0x5c1b6f = {
        report_id: _0x577e1f
      };
      await _0x489a94(null, "report_" + _0x48bb69, "", _0x5c1b6f);
      await _0x5732bd();
    } catch (_0x3ababb) {
      _0x5f7272(_0x3ababb?.message || "The report could not be updated.");
    }
  }
  async function _0x5732bd() {
    if (!_0x1d1616()) {
      return;
    }
    const _0x1544d0 = _0xf70056();
    const _0x347da0 = _0x31662a("chat-moderation-content");
    _0x347da0.replaceChildren();
    const _0x3f469d = document.createElement("p");
    _0x3f469d.className = "moderation-muted";
    _0x3f469d.textContent = "Loading reports…";
    _0x347da0.appendChild(_0x3f469d);
    _0x1544d0.hidden = false;
    try {
      const {
        data: _0x5bebcc,
        error: _0x1f1da1
      } = await _0x4af781.from("alasis_chat_reports").select("id,reporter_id,reported_user_id,message_id,reason,details,status,created_at").in("status", ["open", "reviewing"]).order("created_at", {
        ascending: false
      }).limit(50);
      if (_0x1f1da1) {
        throw _0x1f1da1;
      }
      _0x347da0.replaceChildren();
      const _0x2e2f46 = document.createElement("div");
      _0x2e2f46.className = "moderation-section-title";
      _0x2e2f46.textContent = "Member actions";
      const _0xaed835 = document.createElement("div");
      _0xaed835.className = "moderation-action-card";
      const _0x457987 = document.createElement("select");
      _0x457987.className = "moderation-user-select";
      _0x457987.setAttribute("aria-label", "Select member to moderate");
      const _0x5f3129 = document.createElement("option");
      _0x5f3129.value = "";
      _0x5f3129.textContent = "Select any chat member…";
      _0x457987.appendChild(_0x5f3129);
      _0x84f454.filter(_0x1efdd9 => _0x1efdd9.id !== _0x75cc4b.id).forEach(_0x3a996e => {
        const _0x37700a = document.createElement("option");
        _0x37700a.value = _0x3a996e.id;
        _0x37700a.textContent = (_0x3a996e.handle ? "@" + _0x3a996e.handle : _0x3a996e.name) + (_0x3a996e.online ? " · Online" : "");
        _0x457987.appendChild(_0x37700a);
      });
      const _0x3ce5a9 = document.createElement("input");
      _0x3ce5a9.className = "moderation-reason-input";
      _0x3ce5a9.placeholder = "Reason for action…";
      _0x3ce5a9.maxLength = 500;
      _0x3ce5a9.setAttribute("aria-label", "Moderation reason");
      const _0x2464a3 = document.createElement("select");
      _0x2464a3.className = "moderation-user-select";
      _0x2464a3.setAttribute("aria-label", "Timeout duration");
      [["10", "10 minutes"], ["60", "1 hour"], ["360", "6 hours"], ["1440", "1 day"], ["10080", "7 days"]].forEach(([_0x3da91a, _0x507990]) => {
        const _0x4e39ca = document.createElement("option");
        _0x4e39ca.value = _0x3da91a;
        _0x4e39ca.textContent = _0x507990;
        _0x2464a3.appendChild(_0x4e39ca);
      });
      const _0x5e17d0 = document.createElement("div");
      _0x5e17d0.className = "moderation-controls";
      const _0xdcb289 = document.createElement("button");
      _0xdcb289.type = "button";
      _0xdcb289.textContent = "Timeout";
      _0xdcb289.addEventListener("click", () => {
        if (!_0x457987.value) {
          _0x5f7272("Select a member first.");
          return;
        }
        _0x5f3b5f(_0x457987.value, "timeout", _0x3ce5a9.value, Number(_0x2464a3.value));
      });
      const _0x590208 = document.createElement("button");
      _0x590208.type = "button";
      _0x590208.className = "moderation-danger";
      _0x590208.textContent = "Ban";
      _0x590208.addEventListener("click", () => {
        if (!_0x457987.value) {
          _0x5f7272("Select a member first.");
          return;
        }
        _0x5f3b5f(_0x457987.value, "ban", _0x3ce5a9.value);
      });
      _0x5e17d0.append(_0xdcb289, _0x590208);
      _0xaed835.append(_0x457987, _0x3ce5a9, _0x2464a3, _0x5e17d0);
      _0x347da0.append(_0x2e2f46, _0xaed835);
      const _0x460620 = document.createElement("div");
      _0x460620.className = "moderation-section-title";
      _0x460620.textContent = "Open reports · " + (_0x5bebcc || []).length;
      _0x347da0.appendChild(_0x460620);
      if (!_0x5bebcc?.length) {
        const _0x48bed3 = document.createElement("p");
        _0x48bed3.className = "moderation-muted";
        _0x48bed3.textContent = "No open reports.";
        _0x347da0.appendChild(_0x48bed3);
      }
      (_0x5bebcc || []).forEach(_0x5edb89 => {
        const _0x3ad1f4 = document.createElement("article");
        _0x3ad1f4.className = "moderation-report";
        const _0x2c0bc8 = document.createElement("strong");
        _0x2c0bc8.textContent = _0x5edb89.reason;
        const _0x53db2c = document.createElement("p");
        _0x53db2c.textContent = _0x5edb89.details || "No additional details.";
        const _0x5e13f9 = document.createElement("small");
        _0x5e13f9.textContent = "Reported " + new Date(_0x5edb89.created_at).toLocaleString();
        _0x3ad1f4.append(_0x2c0bc8, _0x53db2c, _0x5e13f9);
        const _0x4aa1ab = document.createElement("div");
        _0x4aa1ab.className = "moderation-controls";
        const _0x5dd36f = document.createElement("button");
        _0x5dd36f.type = "button";
        _0x5dd36f.textContent = "Reviewing";
        _0x5dd36f.addEventListener("click", () => _0x5c638d(_0x5edb89.id, "reviewing"));
        const _0x3ef4e0 = document.createElement("button");
        _0x3ef4e0.type = "button";
        _0x3ef4e0.textContent = "Resolve";
        _0x3ef4e0.addEventListener("click", () => _0x5c638d(_0x5edb89.id, "resolved"));
        const _0x5cfce5 = document.createElement("button");
        _0x5cfce5.type = "button";
        _0x5cfce5.textContent = "Dismiss";
        _0x5cfce5.addEventListener("click", () => _0x5c638d(_0x5edb89.id, "dismissed"));
        _0x4aa1ab.append(_0x5dd36f, _0x3ef4e0, _0x5cfce5);
        if (_0x5edb89.reported_user_id && _0x5edb89.reported_user_id !== _0x75cc4b.id) {
          const _0x23e9d2 = document.createElement("button");
          _0x23e9d2.type = "button";
          _0x23e9d2.textContent = "Timeout";
          _0x23e9d2.addEventListener("click", () => _0x5f3b5f(_0x5edb89.reported_user_id, "timeout", "Action taken from report", 10));
          const _0x3553a3 = document.createElement("button");
          _0x3553a3.type = "button";
          _0x3553a3.textContent = "Ban";
          _0x3553a3.addEventListener("click", () => _0x5f3b5f(_0x5edb89.reported_user_id, "ban", "Action taken from report"));
          _0x4aa1ab.append(_0x23e9d2, _0x3553a3);
        }
        _0x3ad1f4.append(_0x4aa1ab);
        _0x347da0.appendChild(_0x3ad1f4);
      });
      const _0x4225c4 = document.createElement("div");
      _0x4225c4.className = "moderation-section-title";
      _0x4225c4.textContent = "Active restrictions";
      _0x347da0.appendChild(_0x4225c4);
      const {
        data: _0x1a33ab,
        error: _0x31ac4e
      } = await _0x4af781.from("alasis_chat_restrictions").select("id,user_id,restriction_type,reason,expires_at,created_at").eq("active", true).order("created_at", {
        ascending: false
      }).limit(50);
      if (_0x31ac4e) {
        throw _0x31ac4e;
      }
      if (!_0x1a33ab?.length) {
        const _0x2a8f71 = document.createElement("p");
        _0x2a8f71.className = "moderation-muted";
        _0x2a8f71.textContent = "No active timeouts or bans.";
        _0x347da0.appendChild(_0x2a8f71);
      }
      (_0x1a33ab || []).forEach(_0x20c0af => {
        const _0x593b63 = document.createElement("article");
        _0x593b63.className = "moderation-report";
        const _0x3924e2 = document.createElement("strong");
        const _0x2c2d1e = _0x84f454.find(_0x2500b1 => _0x2500b1.id === _0x20c0af.user_id);
        _0x3924e2.textContent = _0x20c0af.restriction_type.toUpperCase() + " · " + (_0x2c2d1e?.name || "Alasis user");
        const _0x1f6ce6 = document.createElement("p");
        _0x1f6ce6.textContent = _0x20c0af.reason || "No reason supplied.";
        const _0x2c3f2a = document.createElement("small");
        _0x2c3f2a.textContent = _0x20c0af.expires_at ? "Expires " + new Date(_0x20c0af.expires_at).toLocaleString() : "No expiry";
        const _0x53b3e3 = document.createElement("button");
        _0x53b3e3.type = "button";
        _0x53b3e3.textContent = "Revoke restriction";
        _0x53b3e3.addEventListener("click", async () => {
          try {
            const {
              error: _0xb560a
            } = await _0x4af781.from("alasis_chat_restrictions").update({
              active: false,
              revoked_by: _0x75cc4b.id,
              revoked_at: new Date().toISOString()
            }).eq("id", _0x20c0af.id);
            if (_0xb560a) {
              throw _0xb560a;
            }
            await _0x489a94(_0x20c0af.user_id, "restriction_revoked", "Restriction revoked", {
              restriction_id: _0x20c0af.id
            });
            await _0x5732bd();
          } catch (_0x28e96e) {
            _0x5f7272(_0x28e96e?.message || "Restriction could not be revoked.");
          }
        });
        _0x593b63.append(_0x3924e2, _0x1f6ce6, _0x2c3f2a, _0x53b3e3);
        _0x347da0.appendChild(_0x593b63);
      });
      if (_0x2ab3a9 === "owner") {
        const _0x31b3f4 = document.createElement("div");
        _0x31b3f4.className = "moderation-section-title";
        _0x31b3f4.textContent = "Moderator access";
        _0x347da0.appendChild(_0x31b3f4);
        const _0x48cb76 = document.createElement("select");
        _0x48cb76.className = "moderation-user-select";
        const _0x3ae8e0 = document.createElement("option");
        _0x3ae8e0.value = "";
        _0x3ae8e0.textContent = "Choose a chat member…";
        _0x48cb76.appendChild(_0x3ae8e0);
        _0x84f454.filter(_0x23a8e4 => _0x23a8e4.id !== _0x75cc4b.id).forEach(_0x157ee0 => {
          const _0x10f0b4 = document.createElement("option");
          _0x10f0b4.value = _0x157ee0.id;
          _0x10f0b4.textContent = _0x157ee0.name + (_0x157ee0.handle ? " · @" + _0x157ee0.handle : "");
          _0x48cb76.appendChild(_0x10f0b4);
        });
        const _0x3447e5 = document.createElement("select");
        _0x3447e5.className = "moderation-user-select";
        [["moderator", "Moderator"], ["admin", "Admin"], ["remove", "Remove staff role"]].forEach(([_0x593659, _0x382a76]) => {
          const _0x15be91 = document.createElement("option");
          _0x15be91.value = _0x593659;
          _0x15be91.textContent = _0x382a76;
          _0x3447e5.appendChild(_0x15be91);
        });
        const _0xb44b88 = document.createElement("button");
        _0xb44b88.type = "button";
        _0xb44b88.textContent = "Update role";
        _0xb44b88.addEventListener("click", async () => {
          if (!_0x48cb76.value) {
            return;
          }
          try {
            let _0x9a4fcb;
            if (_0x3447e5.value === "remove") {
              _0x9a4fcb = await _0x4af781.from("alasis_chat_roles").delete().eq("user_id", _0x48cb76.value);
            } else {
              const _0x3f5fde = {
                user_id: _0x48cb76.value,
                role: _0x3447e5.value,
                granted_by: _0x75cc4b.id
              };
              _0x9a4fcb = await _0x4af781.from("alasis_chat_roles").upsert(_0x3f5fde, {
                onConflict: "user_id"
              });
            }
            if (_0x9a4fcb.error) {
              throw _0x9a4fcb.error;
            }
            await _0x489a94(_0x48cb76.value, "role_" + _0x3447e5.value, "Role updated");
            await _0x5732bd();
          } catch (_0x3f2abb) {
            _0x5f7272(_0x3f2abb?.message || "Role could not be updated.");
          }
        });
        _0x347da0.append(_0x48cb76, _0x3447e5, _0xb44b88);
      }
    } catch (_0xb25a07) {
      _0x347da0.replaceChildren();
      const _0x3a4294 = document.createElement("p");
      _0x3a4294.className = "moderation-muted";
      _0x3a4294.textContent = _0xb25a07?.message || "Moderation data could not be loaded.";
      _0x347da0.appendChild(_0x3a4294);
    }
  }
  function _0x516313(_0x184598 = false) {
    if (_0x3d1ddc) {
      return;
    }
    const _0x3d787d = _0x31662a("chat-message-list");
    const _0x506274 = _0x31662a("chat-empty");
    const _0x4dbdf5 = _0x31662a("chat-messages");
    if (!_0x3d787d || !_0x506274 || !_0x4dbdf5) {
      return;
    }
    const _0x19b9cf = _0x4dbdf5.scrollHeight - _0x4dbdf5.scrollTop - _0x4dbdf5.clientHeight < 90;
    const _0x2fa35b = _0x257aff ? _0x5b4e97.filter(_0xb6fb63 => (String(_0xb6fb63.content || "") + " " + String(_0xb6fb63.username || "")).toLowerCase().includes(_0x257aff)) : _0x5b4e97;
    _0x3d787d.replaceChildren();
    _0x506274.hidden = _0x2fa35b.length > 0;
    if (_0x257aff && !_0x2fa35b.length) {
      const _0xa83674 = _0x506274.querySelector("p");
      if (_0xa83674) {
        _0xa83674.textContent = "No messages match your search.";
      }
    } else {
      const _0x785f94 = _0x506274.querySelector("p");
      if (_0x785f94) {
        _0x785f94.textContent = "No messages yet. Start the conversation.";
      }
    }
    let _0x5da15e = null;
    _0x2fa35b.forEach(_0x320b2d => {
      const _0x50ba38 = _0x320b2d.user_id === _0x75cc4b?.id;
      const _0x3d9f66 = _0x50ba38 ? _0x52fef4(_0x75cc4b) : _0x119f13(_0x320b2d.username || "Alasis user", 40);
      const _0x59b2eb = _0x5da15e && _0x5da15e.user_id === _0x320b2d.user_id && new Date(_0x320b2d.created_at).getTime() - new Date(_0x5da15e.created_at).getTime() < 300000;
      const _0x255913 = document.createElement("article");
      _0x255913.className = "msg" + (_0x59b2eb ? " msg-grouped" : "") + (_0x50ba38 ? " msg-own" : "");
      _0x255913.dataset.id = _0x320b2d.id || "";
      const _0x5f31b0 = document.createElement("button");
      _0x5f31b0.className = "msg-avatar-btn";
      _0x5f31b0.type = "button";
      _0x5f31b0.tabIndex = _0x59b2eb ? -1 : 0;
      _0x5f31b0.setAttribute("aria-label", "View " + _0x3d9f66 + "'s profile");
      const _0x53c874 = {
        name: _0x3d9f66
      };
      _0x5f31b0.addEventListener("click", () => _0x5a845b(_0x320b2d.user_id, _0x53c874));
      if (!_0x59b2eb) {
        const _0x43ec83 = window.PortalAccount?.getPresenceState?.() || {};
        const _0x15e97f = Object.values(_0x43ec83).flat().find(_0x175d32 => _0x175d32?.user_id === _0x320b2d.user_id);
        const _0x2fe584 = _0x84f454.find(_0x2fe02e => _0x2fe02e?.id === _0x320b2d.user_id);
        const _0x2bf34d = String(_0x2fe584?.avatar_url || (_0x50ba38 ? _0x36f467(_0x75cc4b, _0x3d9f66) : "") || _0x15e97f?.avatar_url || "");
        _0x5f31b0.appendChild(_0x12d1bf(_0x3d9f66, "member-avatar", _0x2bf34d || _0x36f467(null, _0x3d9f66)));
      }
      const _0x42b50d = document.createElement("div");
      _0x42b50d.className = "msg-body";
      if (_0x320b2d.reply_to) {
        const _0x508116 = document.createElement("button");
        _0x508116.type = "button";
        _0x508116.className = "msg-reply";
        const _0x3a5af2 = document.createElement("span");
        _0x3a5af2.className = "msg-reply-name";
        _0x3a5af2.textContent = _0x119f13(_0x320b2d.reply_username || "message", 40);
        const _0x161c11 = document.createElement("span");
        _0x161c11.className = "msg-reply-text";
        _0x161c11.textContent = _0x320b2d.reply_content || "Original message";
        _0x508116.append(_0x3a5af2, _0x161c11);
        _0x508116.addEventListener("click", () => _0x446426(_0x320b2d.reply_to));
        _0x42b50d.appendChild(_0x508116);
      }
      if (!_0x59b2eb) {
        const _0x5c289b = document.createElement("div");
        _0x5c289b.className = "msg-meta";
        const _0x275f82 = document.createElement("button");
        _0x275f82.type = "button";
        _0x275f82.className = "msg-name";
        _0x275f82.textContent = _0x3d9f66;
        _0x275f82.setAttribute("aria-label", "View " + _0x3d9f66 + "'s profile");
        const _0x547449 = {
          name: _0x3d9f66
        };
        _0x275f82.addEventListener("click", () => _0x5a845b(_0x320b2d.user_id, _0x547449));
        const _0x8b5adf = document.createElement("time");
        _0x8b5adf.className = "msg-time";
        _0x8b5adf.dateTime = _0x320b2d.created_at || "";
        _0x8b5adf.textContent = _0x4922ad(_0x320b2d.created_at);
        _0x8b5adf.title = new Date(_0x320b2d.created_at).toLocaleString();
        _0x5c289b.append(_0x275f82, _0x8b5adf);
        _0x42b50d.appendChild(_0x5c289b);
      }
      const _0x196cfe = document.createElement("div");
      _0x196cfe.className = "msg-text";
      _0x3765da(_0x196cfe, _0x320b2d.content);
      _0x196cfe.dir = "auto";
      if (_0x320b2d.edited_at) {
        const _0x57d896 = document.createElement("span");
        _0x57d896.className = "msg-edited";
        _0x57d896.textContent = "edited";
        _0x57d896.title = "Edited " + new Date(_0x320b2d.edited_at).toLocaleString();
        _0x196cfe.appendChild(_0x57d896);
      }
      _0x42b50d.appendChild(_0x196cfe);
      _0x53a4c1(_0x42b50d, _0x320b2d.attachments);
      if (_0x320b2d.content && _0x320b2d.content.trim()) {
        const _0x37f52f = _0x197fac();
        const _0xb9ee96 = _0x5ec3be(_0x320b2d.content);
        if (_0xb9ee96 && _0xb9ee96 !== _0x37f52f.language) {
          const _0x514e8f = document.createElement("div");
          _0x514e8f.className = "msg-translation";
          _0x514e8f.dataset.noObf = "true";
          _0x514e8f.hidden = true;
          const _0x31bff3 = document.createElement("button");
          _0x31bff3.type = "button";
          _0x31bff3.className = "msg-translate";
          _0x31bff3.dataset.noObf = "true";
          _0x31bff3.textContent = "Translate to " + _0x37f52f.name;
          _0x31bff3.addEventListener("click", () => _0x184853(_0x320b2d, _0x31bff3, _0x514e8f));
          _0x42b50d.append(_0x31bff3, _0x514e8f);
        }
      }
      const _0x5341be = document.createElement("div");
      _0x5341be.className = "msg-actions";
      const _0x5b7922 = document.createElement("button");
      _0x5b7922.className = "msg-action";
      _0x5b7922.type = "button";
      _0x5b7922.title = "Reply";
      _0x5b7922.setAttribute("aria-label", "Reply");
      const _0x1604b3 = document.createElement("span");
      _0x1604b3.dataset.icon = "reply";
      _0x5b7922.appendChild(_0x1604b3);
      _0x5b7922.addEventListener("click", () => _0x11b433(_0x320b2d));
      _0x5341be.appendChild(_0x5b7922);
      if (!_0x50ba38) {
        const _0x314e20 = document.createElement("button");
        _0x314e20.className = "msg-action msg-report-action";
        _0x314e20.type = "button";
        _0x314e20.title = "Report message";
        _0x314e20.setAttribute("aria-label", "Report message");
        const _0x24ae24 = document.createElement("span");
        _0x24ae24.dataset.icon = "flag";
        _0x314e20.appendChild(_0x24ae24);
        _0x314e20.addEventListener("click", () => _0x8a22ac(_0x320b2d));
        _0x5341be.appendChild(_0x314e20);
      }
      if (_0x50ba38 || _0x38c5d3() && _0x320b2d.user_id !== _0x75cc4b?.id) {
        const _0x386f6a = document.createElement("button");
        _0x386f6a.className = "msg-action msg-edit-action";
        _0x386f6a.type = "button";
        _0x386f6a.title = _0x50ba38 ? "Edit message" : "Edit member message";
        _0x386f6a.setAttribute("aria-label", _0x386f6a.title);
        const _0x5f3712 = document.createElement("span");
        _0x5f3712.dataset.icon = "pencil";
        _0x386f6a.appendChild(_0x5f3712);
        _0x386f6a.addEventListener("click", () => _0x1383bf(_0x320b2d, _0x196cfe, _0x5341be));
        _0x5341be.appendChild(_0x386f6a);
        const _0x269875 = document.createElement("button");
        _0x269875.className = "msg-action msg-delete-action";
        _0x269875.type = "button";
        _0x269875.title = _0x50ba38 ? "Delete message" : "Delete member message";
        _0x269875.setAttribute("aria-label", _0x269875.title);
        const _0x439a3b = document.createElement("span");
        _0x439a3b.dataset.icon = "trash-2";
        _0x269875.appendChild(_0x439a3b);
        _0x269875.addEventListener("click", () => _0x1fbb1b(_0x320b2d));
        _0x5341be.appendChild(_0x269875);
      }
      _0x42b50d.appendChild(_0x5341be);
      _0x255913.append(_0x5f31b0, _0x42b50d);
      _0x3d787d.appendChild(_0x255913);
      _0x5da15e = _0x320b2d;
    });
    window.NebulaIcons?.render(_0x3d787d);
    if (!_0x184598 && _0x19b9cf) {
      _0x4dbdf5.scrollTop = _0x4dbdf5.scrollHeight;
    }
    if (!_0x184598 && _0x5b4e97.length === _0x2fa35b.length) {
      _0x4dbdf5.scrollTop = _0x4dbdf5.scrollHeight;
    }
  }
  function _0x1bb8eb(_0x5227df) {
    if (_0x3d1ddc || !_0x75cc4b || !_0x5227df || _0x5227df.channel !== _0x23498c || _0x5b4e97.some(_0x1bc2da => _0x1bc2da.id === _0x5227df.id)) {
      return;
    }
    const _0xf1a3e5 = _0x31662a("chat-messages");
    const _0x536a60 = _0xf1a3e5 && _0xf1a3e5.scrollHeight - _0xf1a3e5.scrollTop - _0xf1a3e5.clientHeight < 120;
    _0x5b4e97.push(_0x5227df);
    _0x5b4e97.sort((_0x35bca7, _0xba1563) => new Date(_0x35bca7.created_at) - new Date(_0xba1563.created_at));
    if (_0x5b4e97.length > 500) {
      _0x5b4e97 = _0x5b4e97.slice(-500);
    }
    _0x516313(!_0x536a60);
    if (_0x536a60 && _0xf1a3e5) {
      _0xf1a3e5.scrollTop = _0xf1a3e5.scrollHeight;
    }
  }
  async function _0x3fe6d0() {
    const _0x3080a8 = ++_0x52b5cb;
    _0x5f7272("");
    const {
      data: _0xa5c057,
      error: _0x4b58cf
    } = await _0x4af781.from("alasis_chat_messages").select("id,channel,user_id,username,content,created_at,edited_at,reply_to,reply_username,reply_content,attachments").eq("channel", _0x23498c).order("created_at", {
      ascending: false
    }).limit(100);
    if (_0x3080a8 !== _0x52b5cb) {
      return;
    }
    if (_0x4b58cf) {
      throw _0x4b58cf;
    }
    _0x5b4e97 = (_0xa5c057 || []).reverse();
    _0x622f08 = (_0xa5c057 || []).length === 100;
    _0x516313();
  }
  async function _0x3baee3() {
    if (_0x30f3ac || !_0x622f08 || !_0x4af781 || !_0x5b4e97.length) {
      return;
    }
    _0x30f3ac = true;
    const _0x1ae6a1 = _0x31662a("chat-messages");
    const _0x84a0d1 = _0x1ae6a1?.scrollHeight || 0;
    const _0x198d3f = _0x23498c;
    const _0x35fd5b = _0x52b5cb;
    const _0x3f83bc = _0x5b4e97[0];
    try {
      const {
        data: _0x4192c0,
        error: _0x4d2d0
      } = await _0x4af781.from("alasis_chat_messages").select("id,channel,user_id,username,content,created_at,edited_at,reply_to,reply_username,reply_content,attachments").eq("channel", _0x23498c).lt("created_at", _0x3f83bc.created_at).order("created_at", {
        ascending: false
      }).limit(50);
      if (_0x4d2d0) {
        throw _0x4d2d0;
      }
      if (_0x198d3f !== _0x23498c || _0x35fd5b !== _0x52b5cb) {
        return;
      }
      const _0x499b3e = (_0x4192c0 || []).reverse();
      _0x622f08 = _0x499b3e.length === 50;
      if (_0x499b3e.length) {
        _0x5b4e97 = _0x499b3e.concat(_0x5b4e97);
        _0x516313(true);
        if (_0x1ae6a1) {
          _0x1ae6a1.scrollTop = _0x1ae6a1.scrollHeight - _0x84a0d1;
        }
      }
    } catch (_0x3042da) {
      _0x5f7272(_0x3042da?.message || "Older messages could not be loaded.");
    } finally {
      _0x30f3ac = false;
    }
  }
  async function _0x840f58(_0x33f5e9) {
    if (!_0x45052f.includes(_0x33f5e9) || _0x33f5e9 === _0x23498c && !_0x3d1ddc) {
      return;
    }
    _0x58545a();
    _0x1118d4.clear();
    _0x4f0191();
    _0x32a3a7 = [];
    _0x37e886 = "";
    _0x52554f();
    _0x3d1ddc = null;
    _0x5034cc++;
    _0x5ae505 = [];
    if (_0x320b67) {
      _0x4af781.removeChannel(_0x320b67);
    }
    _0xa5abe();
    const _0x130e47 = document.querySelector(".room-icon");
    const _0x4e6e7c = _0x5031a0.get(_0x33f5e9)?.icon || "message-circle";
    if (_0x130e47) {
      _0x130e47.innerHTML = "<span data-icon=\"" + _0x4e6e7c + "\"></span>";
      window.NebulaIcons?.render?.(_0x130e47);
    }
    _0x320b67 = null;
    const _0x4c1d01 = _0x31662a("chat-room-actions");
    _0x4c1d01?.querySelectorAll("[data-dm-action]").forEach(_0x470895 => _0x470895.remove());
    const _0x2a1934 = document.querySelector(".room-sub");
    if (_0x2a1934) {
      _0x2a1934.textContent = _0x5031a0.get(_0x33f5e9)?.staff_only ? "Staff channel" : "Chat with everybody";
    }
    _0x23498c = _0x33f5e9;
    _0x168276(_0x33f5e9);
    document.querySelectorAll("[data-channel]").forEach(_0x39aa0d => {
      _0x39aa0d.classList.toggle("current", _0x39aa0d.dataset.channel === _0x33f5e9);
      _0x39aa0d.setAttribute("aria-current", _0x39aa0d.dataset.channel === _0x33f5e9 ? "page" : "false");
    });
    const _0x2af473 = _0x31662a("chat-room-title");
    const _0x1d64e1 = _0x31662a("chat-input");
    if (_0x2af473) {
      _0x2af473.textContent = _0x5031a0.get(_0x33f5e9)?.name || _0x33f5e9;
    }
    if (_0x1d64e1) {
      _0x1d64e1.placeholder = "Message #" + _0x33f5e9;
    }
    _0x543418();
    const _0x243709 = _0x31662a("chat-search-input");
    if (_0x243709) {
      _0x243709.value = "";
    }
    _0x257aff = "";
    _0x5b4e97 = [];
    _0x622f08 = false;
    _0x1d0683();
    _0x598497();
    _0x52b5cb++;
    _0x516313();
    try {
      await _0x3fe6d0();
    } catch (_0x357432) {
      _0x5f7272(_0x357432?.message || "Could not load this channel.");
    }
  }
  async function _0x3fee6b(_0x5dadce = _0x3d1ddc?.id) {
    if (!_0x4af781 || !_0x75cc4b || !_0x5dadce || _0x3d1ddc?.id !== _0x5dadce) {
      return;
    }
    const {
      data: _0x300162,
      error: _0x3c4c12
    } = await _0x4af781.from("alasis_dm_messages").select("id,conversation_id,sender_id,username,content,created_at,edited_at,reply_to,reply_username,reply_content,attachments").eq("conversation_id", _0x5dadce).order("created_at", {
      ascending: true
    }).limit(200);
    if (_0x3c4c12) {
      throw _0x3c4c12;
    }
    if (_0x3d1ddc?.id !== _0x5dadce) {
      return;
    }
    const _0x3afef4 = new Map(_0x5ae505.map(_0x3a500b => [_0x3a500b.id, _0x3a500b]));
    const _0x538a16 = Array.isArray(_0x300162) ? _0x300162 : [];
    _0x5ae505 = _0x538a16.map(_0x5bde1c => ({
      ..._0x3afef4.get(_0x5bde1c.id),
      ..._0x5bde1c
    }));
    _0x567f29();
  }
  async function _0x129fa0() {
    if (!_0x4af781 || _0x42513a) {
      return;
    }
    _0x42513a = true;
    try {
      const {
        data: _0x1e671f,
        error: _0x4d970f
      } = await _0x4af781.functions.invoke("alasis-chat-members");
      if (_0x4d970f) {
        throw _0x4d970f;
      }
      _0x84f454 = Array.isArray(_0x1e671f?.members) ? _0x1e671f.members : [];
      if (_0x3d1ddc) {
        const _0x35a9fb = _0x3d1ddc.members.map(_0x588e13 => ({
          ..._0x2f456f(_0x588e13.id)
        }));
        _0x3d1ddc.members = _0x35a9fb;
        _0x3d1ddc.member.members = _0x35a9fb;
        if (!_0x3d1ddc.isGroup) {
          const _0x2d55b9 = _0x35a9fb.find(_0x337552 => _0x337552.id !== _0x75cc4b?.id);
          if (_0x2d55b9) {
            _0x3d1ddc.member = {
              ..._0x2d55b9,
              isGroup: false,
              members: _0x35a9fb
            };
          }
        }
        _0x478a01(_0x3d1ddc.member);
        _0x3fee6b(_0x3d1ddc.id).catch(() => {});
      }
      _0xa5abe();
      _0x30065f().catch(() => {});
      if (!_0x3d1ddc) {
        _0x516313(true);
      }
    } catch (_0x2248e3) {
      if (!_0x84f454.length) {
        _0x5f7272(_0x2248e3?.message || "The member list could not be loaded.");
      }
    } finally {
      _0x42513a = false;
    }
  }
  function _0xa5abe() {
    const _0x27968a = _0x31662a("chat-members-list");
    if (!_0x27968a) {
      return;
    }
    if (_0x3d1ddc) {
      const _0x437cec = window.PortalAccount?.getPresenceState?.() || {};
      const _0x37f76e = new Set(Object.values(_0x437cec).flat().map(_0x2f3303 => _0x2f3303?.user_id).filter(Boolean));
      const _0x15a010 = (_0x3d1ddc.members || []).map(_0x1398e0 => ({
        id: _0x1398e0.id,
        name: _0x1398e0.name || "Alasis user",
        handle: _0x1398e0.handle || "",
        avatar: _0x1398e0.avatar || "",
        online: _0x37f76e.has(_0x1398e0.id) || _0x1398e0.id === _0x75cc4b?.id
      })).sort((_0x2eed3c, _0x25b1a4) => _0x2eed3c.id === _0x75cc4b?.id ? -1 : _0x25b1a4.id === _0x75cc4b?.id ? 1 : _0x2eed3c.name.localeCompare(_0x25b1a4.name));
      _0x27968a.replaceChildren();
      const _0x5234e4 = document.createElement("div");
      _0x5234e4.className = "member-group-label";
      _0x5234e4.textContent = "Members · " + _0x15a010.length;
      _0x27968a.appendChild(_0x5234e4);
      _0x15a010.forEach(_0x563cbb => {
        const _0x5b05c9 = document.createElement("div");
        _0x5b05c9.className = "member-row" + (_0x563cbb.id === _0x75cc4b?.id ? " member-self" : "") + (!_0x563cbb.online ? " member-offline" : "");
        _0x5b05c9.setAttribute("role", "button");
        _0x5b05c9.tabIndex = 0;
        _0x5b05c9.setAttribute("aria-label", "View " + _0x563cbb.name + "'s profile");
        _0x5b05c9.addEventListener("click", () => _0x5a845b(_0x563cbb.id));
        _0x5b05c9.addEventListener("keydown", _0x264345 => {
          if (_0x264345.key === "Enter" || _0x264345.key === " ") {
            _0x264345.preventDefault();
            _0x5a845b(_0x563cbb.id);
          }
        });
        const _0x5ee2fd = _0x12d1bf(_0x563cbb.name, "member-avatar", _0x563cbb.avatar || _0x36f467(null, _0x563cbb.name));
        const _0xeac8f4 = document.createElement("span");
        _0xeac8f4.className = "member-status-dot " + (_0x563cbb.online ? "online" : "offline");
        _0x5ee2fd.appendChild(_0xeac8f4);
        const _0x3e5246 = document.createElement("span");
        _0x3e5246.className = "member-name-wrap";
        const _0x2b86d1 = document.createElement("span");
        _0x2b86d1.className = "member-name";
        _0x2b86d1.textContent = _0x563cbb.name + (_0x563cbb.id === _0x75cc4b?.id ? " (you)" : "");
        _0x3e5246.appendChild(_0x2b86d1);
        if (_0x563cbb.handle) {
          const _0x30fd1d = document.createElement("span");
          _0x30fd1d.className = "member-status-text";
          _0x30fd1d.textContent = "@" + _0x563cbb.handle;
          _0x3e5246.appendChild(_0x30fd1d);
        }
        _0x5b05c9.append(_0x5ee2fd, _0x3e5246);
        _0x27968a.appendChild(_0x5b05c9);
      });
      const _0xe96479 = _0x31662a("chat-online-count");
      if (_0xe96479) {
        _0xe96479.textContent = String(_0x15a010.length);
      }
      const _0x53dbb7 = document.querySelector(".members-heading");
      if (_0x53dbb7) {
        _0x53dbb7.firstChild.textContent = "Members — ";
      }
      window.NebulaIcons?.render?.(_0x27968a);
      return;
    }
    const _0x5de0bd = document.querySelector(".members-heading");
    if (_0x5de0bd) {
      _0x5de0bd.firstChild.textContent = "Online — ";
    }
    const _0x544139 = window.PortalAccount?.getPresenceState?.() || {};
    const _0x126243 = new Map();
    Object.values(_0x544139).flat().forEach(_0x465a88 => {
      if (!_0x465a88?.user_id) {
        return;
      }
      _0x126243.set(_0x465a88.user_id, {
        name: _0x119f13(_0x465a88.username || "Alasis user", 40),
        handle: _0x119f13(_0x465a88.handle || "", 24),
        avatar: String(_0x465a88.avatar_url || "")
      });
    });
    const _0x47fc3d = new Map();
    _0x84f454.forEach(_0x2c9020 => {
      if (!_0x2c9020?.id) {
        return;
      }
      _0x47fc3d.set(_0x2c9020.id, {
        name: _0x119f13(_0x2c9020.name || "Alasis user", 40),
        handle: _0x119f13(_0x2c9020.handle || "", 24),
        avatar: String(_0x2c9020.avatar_url || ""),
        bio: _0x119f13(_0x2c9020.bio || "", 160),
        created_at: _0x2c9020.created_at || null
      });
    });
    _0x126243.forEach((_0x20db1d, _0x3c6c56) => {
      const _0x4d6125 = _0x47fc3d.get(_0x3c6c56) || {};
      const _0x12c5cb = {
        name: _0x20db1d.name || _0x4d6125.name || "Alasis user",
        handle: _0x20db1d.handle || _0x4d6125.handle || "",
        avatar: _0x4d6125.avatar || _0x20db1d.avatar || "",
        bio: _0x4d6125.bio || "",
        created_at: _0x4d6125.created_at || null
      };
      _0x47fc3d.set(_0x3c6c56, _0x12c5cb);
    });
    if (_0x75cc4b && !_0x47fc3d.has(_0x75cc4b.id)) {
      _0x47fc3d.set(_0x75cc4b.id, {
        name: _0x52fef4(_0x75cc4b),
        handle: _0x1d36c5(_0x75cc4b),
        avatar: _0x36f467(_0x75cc4b),
        bio: _0x119f13(_0x2d5b8e(_0x75cc4b).bio || "", 160),
        created_at: _0x75cc4b.created_at || null
      });
    }
    const _0xabcf5 = [];
    const _0xdb2b50 = [];
    _0x47fc3d.forEach((_0x247a9d, _0x916ba2) => {
      const _0x4fe752 = {
        id: _0x916ba2,
        ..._0x247a9d
      };
      const _0x1183f3 = _0x4fe752;
      if (_0x126243.has(_0x916ba2) || _0x916ba2 === _0x75cc4b?.id) {
        _0xabcf5.push(_0x1183f3);
      } else {
        _0xdb2b50.push(_0x1183f3);
      }
    });
    const _0x86cabd = _0x3eb7cd => _0x3eb7cd.sort((_0x26d0dd, _0x4dcd01) => {
      if (_0x26d0dd.id === _0x75cc4b?.id) {
        return -1;
      }
      if (_0x4dcd01.id === _0x75cc4b?.id) {
        return 1;
      }
      return _0x26d0dd.name.localeCompare(_0x4dcd01.name);
    });
    _0x86cabd(_0xabcf5);
    _0x86cabd(_0xdb2b50);
    _0x27968a.replaceChildren();
    const _0x3dbb92 = (_0x451424, _0x4468df, _0x534ca9) => {
      if (!_0x534ca9) {
        const _0x370bed = document.createElement("div");
        _0x370bed.className = "member-group-label";
        const _0x19ef43 = document.createElement("span");
        _0x19ef43.textContent = _0x451424 + " · " + _0x4468df.length;
        _0x370bed.appendChild(_0x19ef43);
        _0x27968a.appendChild(_0x370bed);
      }
      _0x4468df.forEach(_0x70cc16 => {
        const _0xc19cdc = document.createElement("div");
        _0xc19cdc.className = "member-row" + (_0x70cc16.id === _0x75cc4b?.id ? " member-self" : "") + (!_0x534ca9 ? " member-offline" : "");
        _0xc19cdc.setAttribute("role", "button");
        _0xc19cdc.tabIndex = 0;
        _0xc19cdc.setAttribute("aria-label", "View " + _0x70cc16.name + "'s profile");
        _0xc19cdc.addEventListener("click", () => _0x5a845b(_0x70cc16.id));
        _0xc19cdc.addEventListener("keydown", _0x3a61c1 => {
          if (_0x3a61c1.key === "Enter" || _0x3a61c1.key === " ") {
            _0x3a61c1.preventDefault();
            _0x5a845b(_0x70cc16.id);
          }
        });
        const _0x3c307f = _0x12d1bf(_0x70cc16.name, "member-avatar", _0x70cc16.avatar || _0x36f467(null, _0x70cc16.name));
        const _0x3d64a6 = document.createElement("span");
        _0x3d64a6.className = "member-status-dot " + (_0x534ca9 ? "online" : "offline");
        _0x3c307f.appendChild(_0x3d64a6);
        const _0x4686d = document.createElement("span");
        _0x4686d.className = "member-name-wrap";
        const _0x43f34e = document.createElement("span");
        _0x43f34e.className = "member-name";
        _0x43f34e.textContent = _0x70cc16.name + (_0x70cc16.id === _0x75cc4b?.id ? " (you)" : "");
        _0x4686d.appendChild(_0x43f34e);
        if (_0x70cc16.handle) {
          const _0x53e773 = document.createElement("span");
          _0x53e773.className = "member-status-text";
          _0x53e773.textContent = "@" + _0x70cc16.handle;
          _0x4686d.appendChild(_0x53e773);
        }
        _0xc19cdc.append(_0x3c307f, _0x4686d);
        _0x27968a.appendChild(_0xc19cdc);
      });
    };
    _0x3dbb92("Online", _0xabcf5, true);
    _0x3dbb92("Offline", _0xdb2b50, false);
    const _0x323480 = _0x31662a("chat-online-count");
    if (_0x323480) {
      _0x323480.textContent = String(_0xabcf5.length);
    }
    window.NebulaIcons?.render(_0x27968a);
  }
  function _0x114d4c() {
    return "alasis-chat-closed-dms:" + (_0x75cc4b?.id || "unknown");
  }
  function _0x4c3432() {
    if (!_0x75cc4b) {
      return;
    }
    try {
      localStorage.setItem(_0x114d4c(), JSON.stringify([..._0x30f849]));
    } catch {}
  }
  function _0x14313c() {
    if (!_0x75cc4b) {
      _0x30f849 = new Set();
      return;
    }
    try {
      const _0x9259 = JSON.parse(localStorage.getItem(_0x114d4c()) || "[]");
      _0x30f849 = new Set(Array.isArray(_0x9259) ? _0x9259.filter(_0x182f4d => typeof _0x182f4d === "string") : []);
    } catch {
      _0x30f849 = new Set();
    }
  }
  function _0xcb7914(_0x2d0ef9) {
    if (!_0x2d0ef9) {
      return;
    }
    _0x30f849.add(_0x2d0ef9);
    _0x4c3432();
    if (_0x3d1ddc?.id === _0x2d0ef9) {
      _0x840f58(_0x23498c);
    }
    _0x30065f().catch(_0x3db4cd => _0x5f7272(_0x3db4cd?.message || "Could not close this DM."));
  }
  function _0x4e68cd(_0x34487f) {
    if (_0x34487f.user_one === _0x75cc4b?.id) {
      return _0x34487f.user_two;
    } else {
      return _0x34487f.user_one;
    }
  }
  function _0x2f456f(_0xb7db7) {
    const _0x185bb5 = _0x84f454.find(_0x75558d => _0x75558d.id === _0xb7db7) || {};
    return {
      id: _0xb7db7,
      name: _0x119f13(_0x185bb5.name || _0x185bb5.username || "Alasis user", 40),
      handle: _0x119f13(_0x185bb5.handle || _0x185bb5.username || "", 24),
      avatar: String(_0x185bb5.avatar_url || "")
    };
  }
  function _0x478a01(_0x187891) {
    const _0x187550 = _0x31662a("chat-room-title");
    const _0x18f570 = document.querySelector(".room-sub");
    const _0x31a81d = document.querySelector(".room-icon");
    if (_0x187550) {
      _0x187550.textContent = _0x187891.name;
    }
    if (_0x18f570) {
      _0x18f570.textContent = _0x187891.isGroup ? _0x187891.subtitle : _0x187891.handle ? "@" + _0x187891.handle : "Direct message";
    }
    if (_0x31a81d) {
      _0x31a81d.innerHTML = "<span data-icon=\"" + (_0x187891.isGroup ? "users" : "message-circle") + "\"></span>";
      window.NebulaIcons?.render?.(_0x31a81d);
    }
    const _0x3eb0e1 = _0x31662a("chat-room-actions");
    if (!_0x3eb0e1) {
      return;
    }
    _0x3eb0e1.querySelectorAll("[data-dm-action]").forEach(_0x15354f => _0x15354f.remove());
    if (_0x187891.isGroup && _0x3d1ddc?.isGroup) {
      const _0x48ebd4 = document.createElement("button");
      _0x48ebd4.type = "button";
      _0x48ebd4.className = "room-head-tool";
      _0x48ebd4.dataset.dmAction = "group-settings";
      _0x48ebd4.title = "Edit group";
      _0x48ebd4.setAttribute("aria-label", "Edit group details");
      _0x48ebd4.innerHTML = "<span data-icon=\"pencil\"></span>";
      _0x48ebd4.addEventListener("click", _0xfc158a);
      _0x3eb0e1.appendChild(_0x48ebd4);
      window.NebulaIcons?.render?.(_0x48ebd4);
    }
    if (!_0x187891.isGroup) {
      const _0x5031b6 = document.createElement("button");
      _0x5031b6.type = "button";
      _0x5031b6.className = "room-head-tool";
      _0x5031b6.dataset.dmAction = "block";
      _0x5031b6.title = "Block user";
      _0x5031b6.setAttribute("aria-label", "Block user");
      _0x5031b6.innerHTML = "<span data-icon=\"user-round-x\"></span>";
      _0x5031b6.addEventListener("click", () => _0xfba809(_0x187891.id));
      _0x3eb0e1.appendChild(_0x5031b6);
      window.NebulaIcons?.render?.(_0x5031b6);
    }
  }
  function _0x567f29() {
    const _0x254a1c = _0x31662a("chat-message-list");
    const _0x2635d8 = _0x31662a("chat-empty");
    const _0x41dc95 = _0x31662a("chat-messages");
    if (!_0x254a1c || !_0x2635d8 || !_0x41dc95) {
      return;
    }
    const _0x5dc375 = _0x41dc95.scrollHeight - _0x41dc95.scrollTop - _0x41dc95.clientHeight < 90;
    const _0x413d74 = _0x41dc95.scrollTop;
    _0x254a1c.replaceChildren();
    _0x2635d8.hidden = _0x5ae505.length > 0;
    const _0x174622 = _0x2635d8.querySelector("p");
    if (_0x174622) {
      _0x174622.textContent = "This is the beginning of your conversation.";
    }
    _0x5ae505.forEach(_0x4b5df4 => {
      const _0xc9ebc4 = _0x4b5df4.sender_id === _0x75cc4b?.id;
      const _0x1a4326 = document.createElement("article");
      _0x1a4326.className = "msg" + (_0xc9ebc4 ? " msg-own" : "");
      const _0x359d44 = document.createElement("div");
      _0x359d44.className = "msg-avatar-btn";
      const _0x4297be = _0x3d1ddc.members?.find(_0x1946e5 => _0x1946e5.id === _0x4b5df4.sender_id) || _0x2f456f(_0x4b5df4.sender_id);
      _0x359d44.appendChild(_0x12d1bf(_0x4297be.name, "member-avatar", _0x4297be.avatar));
      const _0x177e72 = document.createElement("div");
      _0x177e72.className = "msg-body";
      const _0x3c54bf = document.createElement("div");
      _0x3c54bf.className = "msg-meta";
      const _0x28ac4b = document.createElement("span");
      _0x28ac4b.className = "msg-name";
      _0x28ac4b.textContent = _0xc9ebc4 ? _0x52fef4(_0x75cc4b) : _0x4297be.name;
      const _0x59b0f0 = document.createElement("time");
      _0x59b0f0.className = "msg-time";
      _0x59b0f0.dateTime = _0x4b5df4.created_at;
      _0x59b0f0.textContent = _0x4922ad(_0x4b5df4.created_at);
      _0x3c54bf.append(_0x28ac4b, _0x59b0f0);
      if (_0x4b5df4.reply_to) {
        const _0x43f462 = document.createElement("button");
        _0x43f462.type = "button";
        _0x43f462.className = "msg-reply";
        const _0x354017 = document.createElement("span");
        _0x354017.className = "msg-reply-name";
        _0x354017.textContent = _0x119f13(_0x4b5df4.reply_username || "message", 40);
        const _0x15480e = document.createElement("span");
        _0x15480e.className = "msg-reply-text";
        _0x15480e.textContent = _0x4b5df4.reply_content || "Original message";
        _0x43f462.append(_0x354017, _0x15480e);
        _0x43f462.addEventListener("click", () => _0x446426(_0x4b5df4.reply_to));
        _0x177e72.appendChild(_0x43f462);
      }
      const _0x22f9e6 = document.createElement("div");
      _0x22f9e6.className = "msg-text";
      _0x3765da(_0x22f9e6, _0x4b5df4.content);
      if (_0x4b5df4.edited_at) {
        const _0x35f0e5 = document.createElement("span");
        _0x35f0e5.className = "msg-edited";
        _0x35f0e5.textContent = "edited";
        _0x22f9e6.appendChild(_0x35f0e5);
      }
      _0x177e72.append(_0x3c54bf, _0x22f9e6);
      _0x53a4c1(_0x177e72, _0x4b5df4.attachments);
      const _0x49e2de = document.createElement("div");
      _0x49e2de.className = "msg-actions";
      const _0x493faa = document.createElement("button");
      _0x493faa.type = "button";
      _0x493faa.className = "msg-action";
      _0x493faa.title = "Reply";
      _0x493faa.setAttribute("aria-label", "Reply");
      const _0x33c4e5 = document.createElement("span");
      _0x33c4e5.dataset.icon = "reply";
      _0x493faa.appendChild(_0x33c4e5);
      _0x493faa.addEventListener("click", () => _0x11b433(_0x4b5df4));
      _0x49e2de.appendChild(_0x493faa);
      if (_0xc9ebc4) {
        const _0x558218 = document.createElement("button");
        _0x558218.type = "button";
        _0x558218.className = "msg-action msg-edit-action";
        _0x558218.title = "Edit message";
        _0x558218.setAttribute("aria-label", "Edit message");
        const _0xf07259 = document.createElement("span");
        _0xf07259.dataset.icon = "pencil";
        _0x558218.appendChild(_0xf07259);
        _0x558218.addEventListener("click", () => _0x1383bf(_0x4b5df4, _0x22f9e6, _0x49e2de));
        _0x49e2de.appendChild(_0x558218);
        const _0x3f37ae = document.createElement("button");
        _0x3f37ae.type = "button";
        _0x3f37ae.className = "msg-action msg-delete-action";
        _0x3f37ae.title = "Delete message";
        _0x3f37ae.setAttribute("aria-label", "Delete message");
        const _0x5888ab = document.createElement("span");
        _0x5888ab.dataset.icon = "trash-2";
        _0x3f37ae.appendChild(_0x5888ab);
        _0x3f37ae.addEventListener("click", () => _0x1fbb1b(_0x4b5df4));
        _0x49e2de.appendChild(_0x3f37ae);
      }
      _0x177e72.appendChild(_0x49e2de);
      _0x1a4326.dataset.id = _0x4b5df4.id;
      _0x1a4326.append(_0x359d44, _0x177e72);
      _0x254a1c.appendChild(_0x1a4326);
    });
    window.NebulaIcons?.render(_0x254a1c);
    if (_0x5dc375) {
      _0x41dc95.scrollTop = _0x41dc95.scrollHeight;
    } else {
      _0x41dc95.scrollTop = _0x413d74;
    }
  }
  async function _0x30065f() {
    const _0x2b6d29 = _0x31662a("chat-dm-list");
    if (!_0x2b6d29 || !_0x4af781 || !_0x75cc4b) {
      return;
    }
    const _0x28b327 = await _0x4af781.from("alasis_dm_conversation_members").select("conversation_id").eq("user_id", _0x75cc4b.id);
    if (_0x28b327.error) {
      throw _0x28b327.error;
    }
    const _0x108084 = [...new Set((_0x28b327.data || []).map(_0x3d9daf => _0x3d9daf.conversation_id))];
    _0x2b6d29.replaceChildren();
    if (!_0x108084.length) {
      const _0x3fd6fb = document.createElement("div");
      _0x3fd6fb.className = "dm-empty";
      _0x3fd6fb.textContent = "No conversations yet";
      _0x2b6d29.appendChild(_0x3fd6fb);
      return;
    }
    const _0x5232d1 = await _0x4af781.from("alasis_dm_conversations").select("id,user_one,user_two,created_at,is_group,group_name,group_avatar_url,created_by").in("id", _0x108084).order("created_at", {
      ascending: false
    });
    if (_0x5232d1.error) {
      throw _0x5232d1.error;
    }
    const _0x421c33 = (_0x5232d1.data || []).filter(_0x5bf18b => !_0x30f849.has(_0x5bf18b.id));
    if (!_0x421c33.length) {
      const _0x3da33b = document.createElement("div");
      _0x3da33b.className = "dm-empty";
      _0x3da33b.textContent = "No conversations yet";
      _0x2b6d29.appendChild(_0x3da33b);
      return;
    }
    const _0x2e34bb = await _0x4af781.from("alasis_dm_conversation_members").select("conversation_id,user_id").in("conversation_id", _0x421c33.map(_0x3bf8be => _0x3bf8be.id));
    if (_0x2e34bb.error) {
      throw _0x2e34bb.error;
    }
    const _0x7957e9 = new Map();
    (_0x2e34bb.data || []).forEach(_0x9fb58a => {
      if (!_0x7957e9.has(_0x9fb58a.conversation_id)) {
        _0x7957e9.set(_0x9fb58a.conversation_id, []);
      }
      _0x7957e9.get(_0x9fb58a.conversation_id).push(_0x9fb58a.user_id);
    });
    _0x421c33.forEach(_0x5e25ee => {
      const _0x5608c9 = _0x7957e9.get(_0x5e25ee.id) || [];
      const _0x2300cb = _0x5608c9.filter(_0x1def2c => _0x1def2c !== _0x75cc4b.id);
      const _0x18ac3f = _0x2300cb.map(_0x2f456f);
      const _0x54e6ea = Boolean(_0x5e25ee.is_group);
      const _0x20b95d = _0x54e6ea ? {
        id: null,
        isGroup: true,
        name: _0x5e25ee.group_name || _0x18ac3f.slice(0, 3).map(_0x59ca7f => _0x59ca7f.name).join(", "),
        avatar: _0x5e25ee.group_avatar_url || "",
        subtitle: _0x18ac3f.length + " members",
        members: _0x18ac3f
      } : {
        ..._0x2f456f(_0x2300cb[0] || _0x4e68cd(_0x5e25ee)),
        isGroup: false
      };
      const _0x4e2a1d = document.createElement("div");
      _0x4e2a1d.className = "channel-row dm-row";
      _0x4e2a1d.dataset.conversationId = _0x5e25ee.id;
      _0x4e2a1d.setAttribute("role", "button");
      _0x4e2a1d.tabIndex = 0;
      _0x4e2a1d.setAttribute("aria-label", "Open DM with " + _0x20b95d.name);
      _0x4e2a1d.innerHTML = "<span class=\"channel-item\"><span class=\"dm-avatar\"></span><span class=\"dm-text\"><span class=\"channel-name\"></span><span class=\"dm-sub\"></span></span></span>";
      _0x4e2a1d.querySelector(".channel-name").textContent = _0x20b95d.name;
      _0x4e2a1d.querySelector(".dm-sub").textContent = _0x54e6ea ? _0x20b95d.subtitle : _0x20b95d.handle ? "@" + _0x20b95d.handle : "Direct message";
      if (_0x54e6ea) {
        _0x4e2a1d.querySelector(".dm-avatar").appendChild(_0x12d1bf(_0x20b95d.name, "dm-avatar-image", _0x20b95d.avatar));
      } else {
        _0x4e2a1d.querySelector(".dm-avatar").appendChild(_0x12d1bf(_0x20b95d.name, "dm-avatar-image", _0x20b95d.avatar));
      }
      _0x4e2a1d.addEventListener("click", () => _0x361c34(_0x5e25ee, _0x20b95d));
      _0x4e2a1d.addEventListener("keydown", _0x4f008c => {
        if (_0x4f008c.target === _0x4e2a1d && (_0x4f008c.key === "Enter" || _0x4f008c.key === " ")) {
          _0x4f008c.preventDefault();
          _0x361c34(_0x5e25ee, _0x20b95d);
        }
      });
      const _0x524074 = document.createElement("button");
      _0x524074.type = "button";
      _0x524074.className = "dm-close";
      _0x524074.title = "Close DM";
      _0x524074.setAttribute("aria-label", "Close " + _0x20b95d.name);
      _0x524074.innerHTML = "<span data-icon=\"x\"></span>";
      _0x524074.addEventListener("click", _0x565653 => {
        _0x565653.stopPropagation();
        _0xcb7914(_0x5e25ee.id);
      });
      _0x4e2a1d.appendChild(_0x524074);
      _0x2b6d29.appendChild(_0x4e2a1d);
      _0x5c12a3(_0x4e2a1d, _0x25e6ac.has(_0x5e25ee.id), _0x46a02a.get(_0x5e25ee.id) || 0);
    });
    window.NebulaIcons?.render(_0x2b6d29);
  }
  async function _0x2a3c5b() {
    const _0x1f349d = _0x31662a("chat-dm-picker");
    const _0x573bb2 = _0x31662a("chat-dm-search");
    if (!_0x1f349d) {
      return;
    }
    _0x4b39e6 = false;
    _0x378657.clear();
    _0x31662a("chat-dm-picker-title").textContent = "New message";
    _0x31662a("chat-dm-group-mode").hidden = false;
    _0x31662a("chat-dm-group-name").hidden = true;
    _0x31662a("chat-dm-group-create").hidden = true;
    _0x31662a("chat-dm-group-create").disabled = true;
    _0x1f349d.hidden = false;
    if (_0x573bb2) {
      _0x573bb2.hidden = false;
      _0x573bb2.value = "";
      _0x573bb2.focus();
    }
    _0xc57c77("");
  }
  function _0xc57c77(_0x4ed2fd) {
    const _0xff0509 = _0x31662a("chat-dm-results");
    if (!_0xff0509) {
      return;
    }
    _0xff0509.replaceChildren();
    const _0x376052 = String(_0x4ed2fd || "").trim().replace(/^@/, "").toLowerCase();
    const _0x276513 = _0x84f454.filter(_0x9f362e => _0x9f362e.id !== _0x75cc4b?.id && (!_0x376052 || String(_0x9f362e.handle || _0x9f362e.username || _0x9f362e.name || "").toLowerCase().includes(_0x376052))).slice(0, 40);
    if (!_0x276513.length) {
      const _0x5999b7 = document.createElement("div");
      _0x5999b7.className = "dm-empty";
      _0x5999b7.textContent = _0x376052 ? "No members found" : "No members available";
      _0xff0509.appendChild(_0x5999b7);
      return;
    }
    _0x276513.forEach(_0x18e216 => {
      const _0x5769fa = document.createElement("button");
      _0x5769fa.type = "button";
      _0x5769fa.className = "dm-picker-user" + (_0x378657.has(_0x18e216.id) ? " selected" : "");
      _0x5769fa.appendChild(_0x12d1bf(_0x18e216.name || "Alasis user", "member-avatar", _0x18e216.avatar_url || ""));
      const _0x3036b4 = document.createElement("span");
      _0x3036b4.className = "dm-text";
      const _0x576774 = document.createElement("span");
      _0x576774.className = "channel-name";
      _0x576774.textContent = _0x18e216.name || "Alasis user";
      const _0x4e9dee = document.createElement("span");
      _0x4e9dee.className = "dm-sub";
      _0x4e9dee.textContent = _0x18e216.handle ? "@" + _0x18e216.handle : "";
      _0x3036b4.append(_0x576774, _0x4e9dee);
      _0x5769fa.appendChild(_0x3036b4);
      if (_0x4b39e6) {
        const _0x3a9577 = document.createElement("span");
        _0x3a9577.className = "dm-select-mark";
        _0x3a9577.textContent = _0x378657.has(_0x18e216.id) ? "✓" : "+";
        _0x5769fa.appendChild(_0x3a9577);
        _0x5769fa.addEventListener("click", () => {
          if (_0x378657.has(_0x18e216.id)) {
            _0x378657.delete(_0x18e216.id);
          } else {
            _0x378657.add(_0x18e216.id);
          }
          _0x31662a("chat-dm-group-create").disabled = _0x378657.size < 2;
          _0x31662a("chat-dm-group-create").textContent = "Create group (" + _0x378657.size + ")";
          _0xc57c77(_0x31662a("chat-dm-search").value);
        });
      } else {
        _0x5769fa.addEventListener("click", () => _0x33408e(_0x18e216.id));
      }
      _0xff0509.appendChild(_0x5769fa);
    });
  }
  async function _0x13dbef() {
    if (_0x378657.size < 2) {
      return;
    }
    const _0x12b665 = _0x31662a("chat-dm-group-name").value.trim();
    try {
      const {
        data: _0x481a0,
        error: _0x4426a6
      } = await _0x4af781.rpc("alasis_dm_start_group", {
        target_users: [..._0x378657],
        requested_name: _0x12b665 || null
      });
      if (_0x4426a6) {
        throw _0x4426a6;
      }
      const _0x50602b = Array.isArray(_0x481a0) ? _0x481a0[0] : _0x481a0;
      if (!_0x50602b?.id) {
        throw new Error("The group conversation could not be created.");
      }
      _0x30f849.delete(_0x50602b.id);
      _0x4c3432();
      _0x31662a("chat-dm-picker").hidden = true;
      const _0x3a76bd = [..._0x378657];
      const _0x31d863 = [_0x2f456f(_0x75cc4b.id), ..._0x3a76bd.map(_0x2f456f)];
      const _0x242ffe = {
        id: null,
        isGroup: true,
        name: _0x50602b.group_name || _0x31d863.filter(_0x47f688 => _0x47f688.id !== _0x75cc4b.id).map(_0x1d365f => _0x1d365f.name).slice(0, 3).join(", "),
        subtitle: _0x31d863.length + " members",
        members: _0x31d863
      };
      await _0x361c34(_0x50602b, _0x242ffe);
      await _0x30065f();
    } catch (_0x5c9eee) {
      _0x5f7272(_0x5c9eee?.message || "Could not create the group DM.");
    }
  }
  function _0xfc158a() {
    if (!_0x3d1ddc?.isGroup) {
      return;
    }
    const _0x15757c = _0x31662a("chat-group-settings");
    if (!_0x15757c) {
      return;
    }
    _0x31662a("chat-group-name-input").value = _0x3d1ddc.member.name || "";
    _0x31662a("chat-group-avatar-file").value = "";
    _0x15757c.hidden = false;
  }
  async function _0x197356() {
    if (!_0x3d1ddc?.isGroup || !_0x75cc4b) {
      return;
    }
    const _0x506c30 = _0x31662a("chat-group-settings-save");
    const _0x47eef5 = _0x31662a("chat-group-name-input").value.trim().slice(0, 48);
    const _0x1af68b = _0x31662a("chat-group-avatar-file").files?.[0] || null;
    if (_0x1af68b && (!_0x1af68b.type.startsWith("image/") || _0x1af68b.size > 5242880)) {
      _0x5f7272("Choose an image under 5 MB.");
      return;
    }
    if (_0x506c30) {
      _0x506c30.disabled = true;
      _0x506c30.textContent = "Saving…";
    }
    try {
      let _0x1dffe3 = _0x3d1ddc.member.avatar || null;
      if (_0x1af68b) {
        const _0x44aaed = (_0x1af68b.name.split(".").pop() || "png").toLowerCase().replace(/[^a-z0-9]/g, "") || "png";
        const _0x448b29 = _0x75cc4b.id + "/" + _0x3d1ddc.id + "/group-avatar-" + Date.now() + "." + _0x44aaed;
        const {
          error: _0x24994c
        } = await _0x4af781.storage.from("alasis-avatars").upload(_0x448b29, _0x1af68b, {
          upsert: true,
          contentType: _0x1af68b.type,
          cacheControl: "3600"
        });
        if (_0x24994c) {
          throw _0x24994c;
        }
        const {
          data: _0x46c256
        } = _0x4af781.storage.from("alasis-avatars").getPublicUrl(_0x448b29);
        _0x1dffe3 = _0x46c256?.publicUrl || null;
      }
      const _0x4e6ad8 = {
        target_conversation: _0x3d1ddc.id,
        requested_name: _0x47eef5 || null,
        requested_avatar_url: _0x1dffe3
      };
      const {
        data: _0x28d285,
        error: _0x4744d3
      } = await _0x4af781.rpc("alasis_dm_update_group_details", _0x4e6ad8);
      if (_0x4744d3) {
        throw _0x4744d3;
      }
      const _0x45b0f7 = Array.isArray(_0x28d285) ? _0x28d285[0] : _0x28d285;
      _0x3d1ddc.member.name = _0x45b0f7?.group_name || _0x3d1ddc.member.members.filter(_0x274305 => _0x274305.id !== _0x75cc4b.id).slice(0, 3).map(_0x21bc3b => _0x21bc3b.name).join(", ");
      _0x3d1ddc.member.avatar = _0x45b0f7?.group_avatar_url || "";
      _0x3d1ddc.member.subtitle = _0x3d1ddc.members.length + " members";
      _0x478a01(_0x3d1ddc.member);
      _0xa5abe();
      await _0x30065f();
      _0x31662a("chat-group-settings").hidden = true;
    } catch (_0x47c5d2) {
      _0x5f7272(_0x47c5d2?.message || "Could not update this group DM.");
    } finally {
      if (_0x506c30) {
        _0x506c30.disabled = false;
        _0x506c30.textContent = "Save changes";
      }
    }
  }
  async function _0x33408e(_0x26214d) {
    if (!_0x75cc4b || !_0x26214d || _0x26214d === _0x75cc4b.id) {
      return;
    }
    if (_0xf8649.has(_0x26214d)) {
      _0x5f7272("Unblock this user before starting a conversation.");
      return;
    }
    try {
      const _0x424159 = {
        target_user: _0x26214d
      };
      const {
        data: _0x3080d5,
        error: _0xf342be
      } = await _0x4af781.rpc("alasis_dm_start_conversation", _0x424159);
      if (_0xf342be) {
        throw _0xf342be;
      }
      const _0x4ce96e = Array.isArray(_0x3080d5) ? _0x3080d5[0] : _0x3080d5;
      if (!_0x4ce96e?.id) {
        throw new Error("The conversation could not be created.");
      }
      _0x30f849.delete(_0x4ce96e.id);
      _0x4c3432();
      _0x31662a("chat-dm-picker").hidden = true;
      _0x31662a("chat-dm-search").hidden = false;
      _0x31662a("chat-dm-picker-title").textContent = "New message";
      await _0x361c34(_0x4ce96e, _0x2f456f(_0x26214d));
      await _0x30065f();
    } catch (_0x26e29b) {
      _0x5f7272(_0x26e29b?.message || "Could not start this conversation.");
    }
  }
  async function _0x361c34(_0x560d8a, _0x49cf40) {
    _0x30f849.delete(_0x560d8a.id);
    _0x4c3432();
    _0x32a3a7 = [];
    _0x37e886 = "";
    _0x52554f();
    const _0x28575d = ++_0x5034cc;
    await _0x3820da();
    _0x58545a();
    const _0x4f4f83 = await _0x4af781.from("alasis_dm_conversation_members").select("user_id").eq("conversation_id", _0x560d8a.id);
    if (_0x28575d !== _0x5034cc) {
      return;
    }
    if (_0x4f4f83.error) {
      _0x5f7272(_0x4f4f83.error.message);
      return;
    }
    const _0xcc34cd = (_0x4f4f83.data || []).map(_0x14b19d => _0x2f456f(_0x14b19d.user_id));
    const _0x440c19 = Boolean(_0x560d8a.is_group);
    if (_0x440c19) {
      _0x49cf40 = {
        id: null,
        isGroup: true,
        name: _0x560d8a.group_name || _0x49cf40.name || _0xcc34cd.filter(_0x46acf2 => _0x46acf2.id !== _0x75cc4b.id).slice(0, 3).map(_0x4bee99 => _0x4bee99.name).join(", "),
        avatar: _0x560d8a.group_avatar_url || "",
        subtitle: _0xcc34cd.length + " members",
        members: _0xcc34cd
      };
    } else {
      _0x49cf40 = {
        ..._0x49cf40,
        isGroup: false,
        members: _0xcc34cd
      };
    }
    _0x3d1ddc = {
      id: _0x560d8a.id,
      otherId: _0x440c19 ? null : _0x4e68cd(_0x560d8a),
      member: _0x49cf40,
      members: _0xcc34cd,
      isGroup: _0x440c19
    };
    _0x54221b(_0x560d8a.id);
    _0x4f0191();
    _0xa5abe();
    _0x52b5cb++;
    _0x5b4e97 = [];
    _0x622f08 = false;
    _0x1d0683();
    _0x598497();
    _0x31662a("chat-profile-overlay").hidden = true;
    document.querySelectorAll("[data-channel]").forEach(_0x22454c => {
      _0x22454c.classList.remove("current");
      _0x22454c.setAttribute("aria-current", "false");
    });
    _0x478a01(_0x49cf40);
    _0x59febc(false);
    _0x140faf();
    _0x543418();
    try {
      const {
        data: _0x598633,
        error: _0x325446
      } = await _0x4af781.from("alasis_dm_messages").select("id,conversation_id,sender_id,username,content,created_at,edited_at,reply_to,reply_username,reply_content,attachments").eq("conversation_id", _0x560d8a.id).order("created_at", {
        ascending: true
      }).limit(200);
      if (_0x28575d !== _0x5034cc || !_0x3d1ddc || _0x3d1ddc.id !== _0x560d8a.id) {
        return;
      }
      if (_0x325446) {
        throw _0x325446;
      }
      _0x5ae505 = _0x598633 || [];
      _0x567f29();
      if (_0x320b67) {
        _0x4af781.removeChannel(_0x320b67);
      }
      _0x320b67 = _0x4af781.channel("alasis-dm-" + _0x560d8a.id).on("broadcast", {
        event: "typing"
      }, ({
        payload: _0x346304
      }) => _0x22ef85(_0x346304)).on("postgres_changes", {
        event: "*",
        schema: "public",
        table: "alasis_dm_messages",
        filter: "conversation_id=eq." + _0x560d8a.id
      }, _0x4ce3b9 => {
        if (!_0x3d1ddc || _0x3d1ddc.id !== _0x560d8a.id) {
          return;
        }
        if (_0x4ce3b9.eventType === "DELETE") {
          _0x5ae505 = _0x5ae505.filter(_0x33999e => _0x33999e.id !== _0x4ce3b9.old.id);
        } else {
          const _0x585b44 = _0x4ce3b9.new;
          const _0x435cb5 = _0x5ae505.findIndex(_0x1a5739 => _0x1a5739.id === _0x585b44.id);
          if (_0x435cb5 >= 0) {
            _0x5ae505[_0x435cb5] = _0x585b44;
          } else {
            _0x5ae505.push(_0x585b44);
          }
          _0x5ae505.sort((_0x36a7ce, _0x16f1e0) => new Date(_0x36a7ce.created_at) - new Date(_0x16f1e0.created_at));
        }
        _0x567f29();
      }).subscribe(_0x2f2c67 => {
        if (_0x2f2c67 === "SUBSCRIBED" && _0x3d1ddc?.id === _0x560d8a.id && _0x28575d === _0x5034cc) {
          _0x3fee6b(_0x560d8a.id).catch(_0x1e9299 => console.warn("[Alasis chat] DM sync failed:", _0x1e9299));
        } else if (_0x2f2c67 === "CHANNEL_ERROR" || _0x2f2c67 === "TIMED_OUT") {
          _0x5f7272("DM live updates disconnected. Try reopening this conversation.");
        }
      });
      _0x31662a("chat-input").placeholder = "Message " + _0x49cf40.name;
      _0x31662a("chat-input").disabled = false;
      _0x31662a("chat-send").disabled = true;
      _0x31662a("chat-input").focus();
    } catch (_0x4b26d7) {
      _0x5f7272(_0x4b26d7?.message || "Could not load this conversation.");
    }
  }
  async function _0x4193d7(_0x1ec424) {
    _0x1ec424.preventDefault();
    const _0x4648bb = _0x31662a("chat-input");
    const _0x4475b1 = _0x4648bb?.value.trim() || "";
    if (!_0x3d1ddc || !_0x4475b1 && !_0x32a3a7.length || _0x4d6e63) {
      return;
    }
    if (!_0x1d1616() && _0x4475b1.length > 2000) {
      _0x5f7272("Messages must be 2,000 characters or fewer.");
      return;
    }
    if (window.AlasisContentFilter?.isBlocked(_0x4475b1)) {
      _0x5f7272("That message contains language that is not allowed.");
      return;
    }
    _0x4d6e63 = true;
    _0x31662a("chat-send").disabled = true;
    try {
      const {
        data: _0x302503,
        error: _0x4e7c8d
      } = await _0x4af781.from("alasis_dm_messages").insert({
        conversation_id: _0x3d1ddc.id,
        sender_id: _0x75cc4b.id,
        username: _0x52fef4(_0x75cc4b),
        content: _0x4475b1,
        reply_to: _0x916f4e?.id || null,
        reply_username: _0x916f4e?.username || null,
        reply_content: _0x916f4e?.content || null,
        attachments: _0x32a3a7
      }).select("id,conversation_id,sender_id,username,content,created_at,edited_at,reply_to,reply_username,reply_content,attachments").single();
      if (_0x4e7c8d) {
        throw _0x4e7c8d;
      }
      if (_0x3d1ddc?.id === _0x302503.conversation_id) {
        if (!_0x5ae505.some(_0x136d51 => _0x136d51.id === _0x302503.id)) {
          _0x5ae505.push(_0x302503);
        }
        _0x567f29();
      }
      _0x4648bb.value = "";
      _0x4648bb.style.height = "44px";
      _0x32a3a7 = [];
      _0x37e886 = "";
      _0x1d0683();
      _0x52554f();
      _0x5f7272("");
    } catch (_0x2bfd21) {
      _0x5f7272(_0x2bfd21?.message || "Your direct message could not be sent.");
    } finally {
      _0x4d6e63 = false;
      if (_0x3d1ddc) {
        _0x31662a("chat-send").disabled = !_0x4648bb.value.trim();
      }
    }
  }
  async function _0xdfa042() {
    const {
      data: _0x1993f6,
      error: _0x2b371c
    } = await _0x4af781.from("alasis_dm_blocks").select("blocked_id").is("unblocked_at", null);
    if (_0x2b371c) {
      throw _0x2b371c;
    }
    _0xf8649 = new Set((_0x1993f6 || []).map(_0x455dea => _0x455dea.blocked_id));
  }
  async function _0xfba809(_0x1a3bcf) {
    if (!_0x1a3bcf || !_0x75cc4b || !window.confirm("Block this user? Their conversation and messages will be hidden from your DMs.")) {
      return;
    }
    try {
      const _0x2697e9 = {
        target_user: _0x1a3bcf
      };
      const {
        error: _0x4220fe
      } = await _0x4af781.rpc("alasis_dm_block_user", _0x2697e9);
      if (_0x4220fe) {
        throw _0x4220fe;
      }
      _0xf8649.add(_0x1a3bcf);
      if (_0x320b67) {
        _0x4af781.removeChannel(_0x320b67);
      }
      _0x320b67 = null;
      _0x3d1ddc = null;
      _0x5ae505 = [];
      _0x31662a("chat-profile-overlay").hidden = true;
      _0x31662a("chat-room-title").textContent = _0x23498c;
      document.querySelector(".room-sub").textContent = "Chat with everybody";
      _0x31662a("chat-input").placeholder = "Message #" + _0x23498c;
      await _0x3fe6d0();
      await _0x30065f();
      _0x5f7272("User blocked. Their DM conversation is now hidden.");
    } catch (_0x88ea24) {
      _0x5f7272(_0x88ea24?.message || "Could not block this user.");
    }
  }
  async function _0x4d4b19() {
    const _0x2dc8cc = _0x31662a("chat-dm-picker");
    const _0x554ac2 = _0x31662a("chat-dm-results");
    if (!_0x2dc8cc || !_0x554ac2) {
      return;
    }
    _0x2dc8cc.hidden = false;
    _0x31662a("chat-dm-picker-title").textContent = "Blocked users";
    _0x31662a("chat-dm-search").hidden = true;
    _0x554ac2.replaceChildren();
    const {
      data: _0xcbab21,
      error: _0x2384f7
    } = await _0x4af781.from("alasis_dm_blocks").select("blocked_id,created_at").is("unblocked_at", null);
    if (_0x2384f7) {
      _0x5f7272(_0x2384f7.message);
      return;
    }
    if (!(_0xcbab21 || []).length) {
      const _0x2207bc = document.createElement("div");
      _0x2207bc.className = "dm-empty";
      _0x2207bc.textContent = "You haven't blocked anyone.";
      _0x554ac2.appendChild(_0x2207bc);
      return;
    }
    _0xcbab21.forEach(_0xcee659 => {
      const _0x5256b8 = _0x2f456f(_0xcee659.blocked_id);
      const _0x5db925 = document.createElement("div");
      _0x5db925.className = "dm-picker-user";
      _0x5db925.appendChild(_0x12d1bf(_0x5256b8.name, "member-avatar", _0x5256b8.avatar));
      const _0x567ab1 = document.createElement("span");
      _0x567ab1.className = "dm-text";
      _0x567ab1.textContent = _0x5256b8.name;
      const _0x441bb5 = document.createElement("button");
      _0x441bb5.type = "button";
      _0x441bb5.className = "dm-unblock";
      _0x441bb5.textContent = "Unblock";
      _0x441bb5.addEventListener("click", async () => {
        const _0x3fabdb = {
          target_user: _0xcee659.blocked_id
        };
        const _0x5b349c = await _0x4af781.rpc("alasis_dm_unblock_user", _0x3fabdb);
        if (_0x5b349c.error) {
          _0x5f7272(_0x5b349c.error.message);
          return;
        }
        _0xf8649.delete(_0xcee659.blocked_id);
        _0x5db925.remove();
        if (!_0x554ac2.children.length) {
          _0x554ac2.textContent = "You haven't blocked anyone.";
        }
      });
      _0x5db925.append(_0x567ab1, _0x441bb5);
      _0x554ac2.appendChild(_0x5db925);
    });
  }
  async function _0x3820da() {
    const _0x2312b2 = _0x31662a("chat-dm-safety");
    if (!_0x2312b2 || !_0x75cc4b) {
      return;
    }
    try {
      const {
        data: _0xa74fd7,
        error: _0x42a4d3
      } = await _0x4af781.from("alasis_dm_safety_acknowledgements").select("user_id").eq("user_id", _0x75cc4b.id).maybeSingle();
      if (_0x42a4d3) {
        throw _0x42a4d3;
      }
      _0x2312b2.hidden = Boolean(_0xa74fd7);
    } catch (_0x4be71b) {
      console.warn("[Alasis chat] DM safety acknowledgement could not be checked:", _0x4be71b);
    }
  }
  async function _0x35cd84(_0x3a2c5b) {
    if (_0x242231 === _0x3a2c5b.id) {
      return;
    }
    _0x242231 = _0x3a2c5b.id;
    _0x9adba6();
    _0x4af781 = window.PortalAccount?.getClient();
    if (!_0x4af781) {
      throw new Error("Alasis account service is unavailable.");
    }
    _0x3fd55d();
    _0x28542d();
    _0x168276(_0x23498c);
    await _0x2bb8ce(_0x3a2c5b.id);
    _0x14313c();
    await _0xdfa042().catch(_0x3b09b3 => console.warn("[Alasis chat] DM blocks unavailable:", _0x3b09b3));
    await _0x30065f().catch(_0x213aae => console.warn("[Alasis chat] DM list unavailable:", _0x213aae));
    await _0x3528a1();
    await _0x3fe6d0();
    if (_0x242231 !== _0x3a2c5b.id || _0x75cc4b?.id !== _0x3a2c5b.id) {
      return;
    }
    window.removeEventListener("alasis-presence-change", _0xa5abe);
    window.addEventListener("alasis-presence-change", _0xa5abe);
    _0x129fa0();
    await _0x49cc08();
    if (_0x5c3185) {
      window.clearInterval(_0x5c3185);
    }
    _0x5c3185 = window.setInterval(_0x129fa0, 60000);
    _0x2f981e = _0x4af781.channel("alasis-chat-messages").on("broadcast", {
      event: "typing"
    }, ({
      payload: _0x3906d9
    }) => _0x22ef85(_0x3906d9)).on("postgres_changes", {
      event: "*",
      schema: "public",
      table: "alasis_chat_channels"
    }, () => {
      _0x3528a1().catch(_0x255932 => _0x5f7272(_0x255932?.message || "Channels could not be refreshed."));
    }).on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "alasis_chat_messages"
    }, _0x43c89d => {
      _0x3ccd57(_0x43c89d.new);
      _0x2f4e14(_0x43c89d.new);
      _0x1bb8eb(_0x43c89d.new);
    }).on("postgres_changes", {
      event: "UPDATE",
      schema: "public",
      table: "alasis_chat_messages"
    }, _0x1e822b => {
      const _0x3da895 = _0x1e822b.new;
      if (!_0x3da895?.id) {
        return;
      }
      _0x5b4e97 = _0x5b4e97.map(_0xf2f878 => _0xf2f878.id === _0x3da895.id ? _0x3da895 : _0xf2f878);
      _0x516313(true);
    }).on("postgres_changes", {
      event: "DELETE",
      schema: "public",
      table: "alasis_chat_messages"
    }, _0x100a72 => {
      const _0x4ab8c2 = _0x100a72.old?.id;
      if (!_0x4ab8c2) {
        return;
      }
      _0x5b4e97 = _0x5b4e97.filter(_0x3d33c4 => _0x3d33c4.id !== _0x4ab8c2);
      _0x516313(true);
    }).subscribe(_0x5cf01a => {
      if (_0x5cf01a === "CHANNEL_ERROR" || _0x5cf01a === "TIMED_OUT") {
        _0x5f7272("Live updates disconnected. Try reloading the chat.");
      }
    });
    _0x4dea4e = _0x4af781.channel("alasis-dm-inbox").on("postgres_changes", {
      event: "INSERT",
      schema: "public",
      table: "alasis_dm_messages"
    }, _0x2bdd89 => _0x590c5b(_0x2bdd89.new)).subscribe(_0x738ff2 => {
      if (_0x738ff2 === "CHANNEL_ERROR" || _0x738ff2 === "TIMED_OUT") {
        console.warn("[Alasis chat] DM notifications disconnected.");
      }
    });
    _0xa5abe();
  }
  function _0x23b600(_0xb490b7) {
    const _0x5eb84e = String(_0xb490b7 || "").replace(/^@/, "").toLowerCase();
    if (!_0x5eb84e) {
      return null;
    }
    return _0x84f454.find(_0x452801 => String(_0x452801.handle || "").toLowerCase() === _0x5eb84e || String(_0x452801.username || "").toLowerCase() === _0x5eb84e || String(_0x452801.name || "").toLowerCase() === _0x5eb84e) || null;
  }
  function _0x2409e0(_0x3a6a8f) {
    const _0x55e496 = String(_0x3a6a8f || "").match(/^(\d+)(m|h|d)$/i);
    if (!_0x55e496) {
      return null;
    }
    const _0x3fba67 = Number(_0x55e496[1]);
    const _0x26bdad = {
      m: 1,
      h: 60,
      d: 1440
    }[_0x55e496[2].toLowerCase()];
    const _0x50304a = _0x3fba67 * _0x26bdad;
    if (Number.isInteger(_0x50304a) && _0x50304a >= 1 && _0x50304a <= 10080) {
      return _0x50304a;
    } else {
      return null;
    }
  }
  async function _0x131f83(_0x3815f3) {
    const {
      data: _0x412d2d,
      error: _0x31425f
    } = await _0x4af781.from("alasis_chat_roles").select("role").eq("user_id", _0x3815f3).maybeSingle();
    if (_0x31425f) {
      throw _0x31425f;
    }
    return _0x412d2d?.role || null;
  }
  async function _0x50887f(_0xaf786f) {
    if (!_0xaf786f.startsWith("/")) {
      return false;
    }
    if (!_0x1d1616()) {
      _0x5f7272("You don't have permission to use moderation commands.");
      return true;
    }
    const _0x40f564 = _0xaf786f.trim().split(/\s+/);
    const _0x5e996b = _0x40f564[0].toLowerCase();
    if (_0x5e996b === "/modhelp") {
      _0x5f7272("/timeout @user 10m [reason] · /ban @user [reason] · /untimeout @user · /unban @user");
      return true;
    }
    const _0x31c689 = ["/timeout", "/ban", "/untimeout", "/unban"];
    if (!_0x31c689.includes(_0x5e996b)) {
      _0x5f7272("Unknown command. Use /modhelp to see moderation commands.");
      return true;
    }
    const _0x35dad3 = _0x23b600(_0x40f564[1]);
    if (!_0x35dad3) {
      _0x5f7272("Couldn't find that member. Use their exact @username.");
      return true;
    }
    if (_0x35dad3.id === _0x75cc4b.id) {
      _0x5f7272("You can't apply a restriction to yourself.");
      return true;
    }
    try {
      const _0x3cbe24 = await _0x131f83(_0x35dad3.id);
      const _0x5ad1eb = {
        moderator: 1,
        admin: 2,
        owner: 3
      };
      if (_0x3cbe24 && (_0x5ad1eb[_0x3cbe24] || 0) >= (_0x5ad1eb[_0x2ab3a9] || 0)) {
        _0x5f7272("You can't moderate a staff member with an equal or higher role.");
        return true;
      }
      if (_0x5e996b === "/timeout" || _0x5e996b === "/ban") {
        const _0x2c91e8 = _0x5e996b === "/timeout" ? _0x2409e0(_0x40f564[2]) : null;
        if (_0x5e996b === "/timeout" && !_0x2c91e8) {
          _0x5f7272("Use a timeout duration like 10m, 2h, or 1d (maximum 7 days).");
          return true;
        }
        const _0x3ea962 = _0x40f564.slice(_0x5e996b === "/timeout" ? 3 : 2).join(" ") || "No reason provided";
        const _0x4fc200 = _0x2c91e8 ? new Date(Date.now() + _0x2c91e8 * 60000).toISOString() : null;
        const {
          error: _0x5c9454
        } = await _0x4af781.from("alasis_chat_restrictions").insert({
          user_id: _0x35dad3.id,
          restriction_type: _0x5e996b === "/ban" ? "ban" : "timeout",
          reason: _0x119f13(_0x3ea962, 500),
          expires_at: _0x4fc200,
          created_by: _0x75cc4b.id,
          active: true
        });
        if (_0x5c9454) {
          throw _0x5c9454;
        }
        const _0x417190 = {
          expires_at: _0x4fc200
        };
        await _0x489a94(_0x35dad3.id, _0x5e996b.slice(1), _0x3ea962, _0x417190);
        _0x5f7272((_0x5e996b === "/ban" ? "Banned " : "Timed out ") + (_0x35dad3.handle ? "@" + _0x35dad3.handle : _0x35dad3.name) + ".");
      } else {
        const _0x56fd5f = _0x5e996b === "/unban" ? "ban" : "timeout";
        const {
          data: _0x262def,
          error: _0xbf2842
        } = await _0x4af781.from("alasis_chat_restrictions").update({
          active: false,
          revoked_by: _0x75cc4b.id,
          revoked_at: new Date().toISOString()
        }).eq("user_id", _0x35dad3.id).eq("restriction_type", _0x56fd5f).eq("active", true).select("id");
        if (_0xbf2842) {
          throw _0xbf2842;
        }
        if (!_0x262def?.length) {
          _0x5f7272("That member has no active " + _0x56fd5f + ".");
          return true;
        }
        await _0x489a94(_0x35dad3.id, _0x5e996b.slice(1), "", {
          restriction_ids: _0x262def.map(_0x29f595 => _0x29f595.id)
        });
        _0x5f7272((_0x56fd5f === "ban" ? "Unbanned " : "Removed timeout from ") + (_0x35dad3.handle ? "@" + _0x35dad3.handle : _0x35dad3.name) + ".");
      }
      if (_0x7ae6e4 && !_0x7ae6e4.hidden) {
        await _0x5732bd();
      }
    } catch (_0x4c6f87) {
      _0x5f7272(_0x4c6f87?.message || "The moderation command failed.");
    }
    return true;
  }
  async function _0xdddb43(_0x539e63) {
    _0x539e63.preventDefault();
    if (_0x3d1ddc) {
      return _0x4193d7(_0x539e63);
    }
    _0x58545a();
    if (_0x4d6e63 || !_0x75cc4b || !_0x4af781) {
      return;
    }
    const _0x538e94 = _0x31662a("chat-input");
    const _0x31d492 = _0x538e94.value.trim();
    if (!_0x31d492 && !_0x32a3a7.length) {
      return;
    }
    if (!_0x2dda04()) {
      _0x5f7272("Only moderators, admins, and owners can post in this channel.");
      return;
    }
    if (/@(?:everyone|here)\b/i.test(_0x31d492) && !_0x1d1616()) {
      _0x5f7272("Only moderators, admins, and owners can use @everyone and @here.");
      return;
    }
    if (_0x31d492.startsWith("/")) {
      const _0x248c71 = await _0x50887f(_0x31d492);
      if (_0x248c71) {
        _0x538e94.value = "";
        _0x538e94.style.height = "44px";
        _0x543418();
      }
      return;
    }
    if (!_0x1d1616() && Date.now() < _0x8a5c56) {
      _0x543418();
      return;
    }
    if (!_0x1d1616() && _0x31d492.length > 1000) {
      _0x5f7272("Messages must be 1,000 characters or fewer.");
      return;
    }
    const _0x2a2918 = window.AlasisContentFilter;
    if (_0x2a2918?.isBlocked(_0x31d492)) {
      _0x5f7272("That message contains language that is not allowed.");
      return;
    }
    if (_0x2a2918?.isBlocked(_0x52fef4(_0x75cc4b)) || _0x2a2918?.isBlocked(_0x1d36c5(_0x75cc4b))) {
      _0x5f7272("Your profile name contains language that is not allowed. Update it in Account settings.");
      return;
    }
    _0x4d6e63 = true;
    const _0x39a719 = _0x31662a("chat-send");
    if (_0x39a719) {
      _0x39a719.disabled = true;
    }
    _0x5f7272("");
    try {
      const {
        data: _0x4fdb42,
        error: _0x52fef8
      } = await _0x4af781.from("alasis_chat_messages").insert({
        channel: _0x23498c,
        user_id: _0x75cc4b.id,
        username: _0x52fef4(_0x75cc4b),
        content: _0x31d492,
        reply_to: _0x916f4e?.id || null,
        reply_username: _0x916f4e?.username || null,
        reply_content: _0x916f4e?.content || null,
        attachments: _0x32a3a7
      }).select("id,channel,user_id,username,content,created_at,edited_at,reply_to,reply_username,reply_content,attachments").single();
      if (_0x52fef8) {
        throw _0x52fef8;
      }
      _0x8a5c56 = new Date(_0x4fdb42.created_at).getTime() + 5000;
      _0x543418();
      _0x1bb8eb(_0x4fdb42);
      _0x1d0683();
      _0x598497();
      _0x538e94.value = "";
      _0x538e94.style.height = "44px";
      _0x32a3a7 = [];
      _0x37e886 = "";
      _0x52554f();
      const _0x3e6718 = _0x31662a("chat-emoji-menu");
      if (_0x3e6718) {
        _0x3e6718.hidden = true;
      }
      _0x31662a("chat-emoji-toggle")?.setAttribute("aria-expanded", "false");
    } catch (_0xc8aa44) {
      if (String(_0xc8aa44?.message || "").includes("ALASIS_SLOWMODE")) {
        await _0x2bb8ce(_0x75cc4b.id);
      }
      _0x5f7272(_0xc8aa44?.message || "Your message could not be sent.");
    } finally {
      _0x4d6e63 = false;
      _0x543418();
      _0x538e94.focus();
    }
  }
  const _0x19ab34 = "alasis-chat-files";
  const _0x400e8f = 26214400;
  const _0x37ebef = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "application/pdf", "text/plain", "application/zip", "application/x-zip-compressed", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "application/vnd.ms-powerpoint", "application/vnd.openxmlformats-officedocument.presentationml.presentation", "video/mp4", "video/webm", "audio/mpeg", "audio/mp4", "audio/ogg"]);
  function _0x52554f() {
    const _0x276240 = _0x31662a("chat-attachment-queue");
    if (!_0x276240) {
      return;
    }
    _0x276240.replaceChildren();
    _0x276240.hidden = !_0x32a3a7.length;
    _0x32a3a7.forEach((_0x16b6f5, _0x353681) => {
      const _0x1cbc92 = document.createElement("div");
      _0x1cbc92.className = "chat-attachment-chip";
      const _0xa0d7bc = document.createElement("span");
      _0xa0d7bc.textContent = _0x16b6f5.name;
      const _0x2f0d9d = document.createElement("button");
      _0x2f0d9d.type = "button";
      _0x2f0d9d.textContent = "×";
      _0x2f0d9d.setAttribute("aria-label", "Remove " + _0x16b6f5.name);
      _0x2f0d9d.addEventListener("click", () => {
        _0x32a3a7.splice(_0x353681, 1);
        _0x52554f();
      });
      _0x1cbc92.append(_0xa0d7bc, _0x2f0d9d);
      _0x276240.appendChild(_0x1cbc92);
    });
  }
  async function _0x87d508(_0xe2ec35) {
    if (!_0x75cc4b || !_0x4af781) {
      return;
    }
    const _0x556588 = _0x3d1ddc ? "dm-" + _0x3d1ddc.id : "channel-" + _0x23498c;
    if (_0x32a3a7.length && _0x37e886 !== _0x556588) {
      _0x32a3a7 = [];
      _0x52554f();
    }
    _0x37e886 = _0x556588;
    for (const _0x184195 of Array.from(_0xe2ec35 || [])) {
      if (_0x184195.size > _0x400e8f) {
        _0x5f7272(_0x184195.name + " is larger than 25 MB.");
        continue;
      }
      if (!_0x37ebef.has(_0x184195.type)) {
        _0x5f7272(_0x184195.name + " has an unsupported file type.");
        continue;
      }
      if (_0x32a3a7.length >= 10) {
        _0x5f7272("You can attach up to 10 files per message.");
        break;
      }
      const _0x494c9e = _0x184195.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-100) || "file";
      const _0x217ccb = _0x75cc4b.id + "/" + _0x556588 + "/" + crypto.randomUUID() + "-" + _0x494c9e;
      try {
        const {
          error: _0x17a8f6
        } = await _0x4af781.storage.from(_0x19ab34).upload(_0x217ccb, _0x184195, {
          cacheControl: "3600",
          contentType: _0x184195.type,
          upsert: false
        });
        if (_0x17a8f6) {
          throw _0x17a8f6;
        }
        const _0x2b12b5 = {
          path: _0x217ccb,
          name: _0x184195.name,
          type: _0x184195.type,
          size: _0x184195.size
        };
        _0x32a3a7.push(_0x2b12b5);
        _0x52554f();
        _0x5f7272("");
      } catch (_0x2c6fa4) {
        _0x5f7272(_0x2c6fa4?.message || "Could not upload " + _0x184195.name + ".");
      }
    }
  }
  function _0x53a4c1(_0x513905, _0x41664e) {
    if (!Array.isArray(_0x41664e) || !_0x41664e.length) {
      return;
    }
    const _0x173a30 = document.createElement("div");
    _0x173a30.className = "msg-attachments";
    _0x513905.appendChild(_0x173a30);
    _0x41664e.slice(0, 10).forEach(async _0x520caa => {
      if (!_0x520caa?.path || typeof _0x520caa.name !== "string") {
        return;
      }
      const {
        data: _0x42a966,
        error: _0x163d57
      } = await _0x4af781.storage.from(_0x19ab34).createSignedUrl(_0x520caa.path, 3600, {
        download: false
      });
      if (_0x163d57 || !_0x42a966?.signedUrl) {
        return;
      }
      const _0xad2c2c = String(_0x520caa.type || "").toLowerCase().startsWith("image/");
      const _0x53a9a8 = document.createElement("a");
      _0x53a9a8.href = _0x42a966.signedUrl;
      _0x53a9a8.target = "_blank";
      _0x53a9a8.rel = "noopener noreferrer";
      if (_0xad2c2c) {
        _0x53a9a8.className = "msg-attachment msg-image-attachment";
        _0x53a9a8.title = "Open " + _0x520caa.name;
        const _0x9c0a41 = document.createElement("img");
        _0x9c0a41.className = "msg-attachment-image";
        _0x9c0a41.src = _0x42a966.signedUrl;
        _0x9c0a41.alt = _0x520caa.name;
        _0x9c0a41.loading = "lazy";
        _0x9c0a41.decoding = "async";
        _0x53a9a8.appendChild(_0x9c0a41);
      } else {
        _0x53a9a8.className = "msg-attachment";
        _0x53a9a8.textContent = _0x520caa.name;
      }
      _0x173a30.appendChild(_0x53a9a8);
    });
  }
  const _0x2e604f = "pRGCbF1lhaix0cicvFGXsxYvgcn8Sof5OeQ6GShjofXzJjvimrfdOVaOLJyqy1iG";
  async function _0x4fe574(_0xc0965f) {
    const _0x3c1484 = _0x31662a("chat-gif-results");
    if (!_0x3c1484) {
      return;
    }
    const _0x1a8feb = ++_0x4f12d8;
    _0x3c1484.textContent = "Loading KLIPY…";
    try {
      const _0x271c22 = Boolean(String(_0xc0965f || "").trim());
      const _0x51bbf8 = _0x271c22 ? "search" : "trending";
      const _0x17b88b = new URL("https://api.klipy.com/api/v1/" + encodeURIComponent(_0x2e604f) + "/gifs/" + _0x51bbf8);
      const _0x36fceb = {
        page: "1",
        per_page: "24",
        locale: "en_US",
        content_filter: "high",
        format_filter: "gif,webp"
      };
      if (_0x271c22) {
        _0x36fceb.q = String(_0xc0965f).trim();
      }
      _0x17b88b.search = new URLSearchParams(_0x36fceb).toString();
      const _0x3ee16e = await fetch(_0x17b88b);
      if (!_0x3ee16e.ok) {
        throw new Error("KLIPY GIF search is unavailable.");
      }
      const _0x4f548c = await _0x3ee16e.json();
      if (_0x1a8feb !== _0x4f12d8) {
        return;
      }
      _0x3c1484.replaceChildren();
      const _0x451d49 = Array.isArray(_0x4f548c?.data?.data) ? _0x4f548c.data.data : Array.isArray(_0x4f548c?.data?.results) ? _0x4f548c.data.results : Array.isArray(_0x4f548c?.results) ? _0x4f548c.results : Array.isArray(_0x4f548c?.data) ? _0x4f548c.data : [];
      _0x451d49.forEach(_0x30971b => {
        const _0x264e56 = _0x30971b.media_formats || {};
        const _0x3b1aca = _0x264e56.gif || _0x264e56.webp || _0x264e56.mediumgif || _0x264e56.tinygif;
        const _0x4e5159 = _0x264e56.webp || _0x264e56.preview || _0x264e56.tinygif || _0x3b1aca;
        if (!_0x3b1aca?.url || !_0x3b1aca.url.startsWith("https://")) {
          return;
        }
        const _0x18bcc8 = _0x30971b.content_description || _0x30971b.title || "GIF";
        const _0x181c62 = document.createElement("button");
        _0x181c62.type = "button";
        _0x181c62.className = "chat-gif-result";
        _0x181c62.title = _0x18bcc8;
        const _0x363ac3 = document.createElement("img");
        _0x363ac3.src = _0x4e5159?.url || _0x3b1aca.url;
        _0x363ac3.alt = _0x18bcc8;
        _0x363ac3.loading = "lazy";
        _0x181c62.appendChild(_0x363ac3);
        _0x181c62.addEventListener("click", () => {
          const _0x3564d3 = _0x31662a("chat-input");
          const _0x47503f = "![" + String(_0x18bcc8).replace(/[\[\]]/g, "") + "](" + _0x3b1aca.url + ")";
          const _0x126c2c = _0x3564d3.selectionStart ?? _0x3564d3.value.length;
          const _0x4b4cba = _0x3564d3.selectionEnd ?? _0x3564d3.value.length;
          _0x3564d3.setRangeText((_0x3564d3.value && !_0x3564d3.value.endsWith(" ") ? " " : "") + _0x47503f, _0x126c2c, _0x4b4cba, "end");
          _0x3564d3.dispatchEvent(new Event("input", {
            bubbles: true
          }));
          _0x31662a("chat-gif-picker").hidden = true;
          _0x31662a("chat-gif-toggle").setAttribute("aria-expanded", "false");
          _0x3564d3.focus();
        });
        _0x3c1484.appendChild(_0x181c62);
      });
      if (!_0x3c1484.children.length) {
        _0x3c1484.textContent = "No GIFs found.";
      }
    } catch (_0x43e83d) {
      _0x3c1484.textContent = _0x43e83d?.message || "KLIPY GIF search failed.";
    }
  }
  function _0x59febc(_0x2d7bf3) {
    const _0x5cd1f0 = _0x31662a("chat-search-box");
    const _0x186c5a = _0x31662a("chat-search-toggle");
    const _0x4184fc = _0x31662a("chat-search-input");
    if (!_0x5cd1f0 || !_0x186c5a) {
      return;
    }
    _0x5cd1f0.hidden = !_0x2d7bf3;
    _0x186c5a.setAttribute("aria-expanded", String(_0x2d7bf3));
    if (_0x2d7bf3) {
      _0x4184fc?.focus();
    } else {
      if (_0x4184fc) {
        _0x4184fc.value = "";
      }
      _0x257aff = "";
      _0x516313(true);
    }
  }
  function _0x516c0e(_0x8a1d46) {
    const _0x2a4a04 = _0x31662a("chat-input");
    if (!_0x2a4a04) {
      return;
    }
    const _0x1070ce = _0x2a4a04.selectionStart ?? _0x2a4a04.value.length;
    const _0x5848c6 = _0x2a4a04.selectionEnd ?? _0x2a4a04.value.length;
    _0x2a4a04.setRangeText(_0x8a1d46, _0x1070ce, _0x5848c6, "end");
    _0x2a4a04.dispatchEvent(new Event("input", {
      bubbles: true
    }));
    _0x2a4a04.focus();
  }
  function _0x43122c() {
    if (_0x19a4e8) {
      return;
    }
    _0x19a4e8 = true;
    const _0xa824c9 = _0x31662a("chat-auth-screen");
    if (_0xa824c9) {
      _0xa824c9.hidden = false;
    }
    window.addEventListener("message", _0x4a2bb9 => {
      if (_0x4a2bb9.source === parent && _0x4a2bb9.data?.alasis === "view-active") {
        window.PortalAccount?.refresh();
      }
    });
    _0x31662a("chat-auth-signin")?.addEventListener("click", () => {
      window.AlasisPageRuntime?.send("navigate", {
        view: "account"
      });
    });
    _0x31662a("chat-signout")?.addEventListener("click", async () => {
      try {
        await window.PortalAccount?.signOut();
      } catch (_0xbbe407) {
        _0x5f7272(_0xbbe407?.message || "Could not sign out.");
      }
    });
    _0x31662a("chat-current-user")?.addEventListener("click", () => {
      window.AlasisPageRuntime?.send("navigate", {
        view: "account"
      });
    });
    _0x31662a("chat-channel-create")?.addEventListener("click", () => {
      _0x31662a("chat-channel-create-modal").hidden = false;
      _0x31662a("chat-channel-name")?.focus();
      _0x135912(_0x31662a("chat-channel-icon-search")?.value || "");
    });
    _0x31662a("chat-channel-create-close")?.addEventListener("click", () => {
      _0x31662a("chat-channel-create-modal").hidden = true;
    });
    _0x31662a("chat-channel-create-cancel")?.addEventListener("click", () => {
      _0x31662a("chat-channel-create-modal").hidden = true;
    });
    _0x31662a("chat-channel-icon-search")?.addEventListener("input", _0x5520aa => _0x135912(_0x5520aa.target.value));
    _0x31662a("chat-channel-create-form")?.addEventListener("submit", _0x4c9126 => {
      _0x4c9126.preventDefault();
      _0x3f2d09();
    });
    _0x31662a("chat-composer")?.addEventListener("submit", _0xdddb43);
    _0x543418();
    _0x31662a("chat-reply-cancel")?.addEventListener("click", _0x1d0683);
    _0x31662a("chat-search-toggle")?.addEventListener("click", () => {
      _0x59febc(_0x31662a("chat-search-box")?.hidden !== false);
    });
    _0x31662a("chat-search-close")?.addEventListener("click", () => _0x59febc(false));
    _0x31662a("chat-search-input")?.addEventListener("input", _0xccf363);
    _0x31662a("chat-emoji-toggle")?.addEventListener("click", () => {
      const _0x464977 = _0x31662a("chat-emoji-menu");
      if (_0x464977) {
        _0x464977.hidden = !_0x464977.hidden;
        _0x31662a("chat-emoji-toggle")?.setAttribute("aria-expanded", String(!_0x464977.hidden));
      }
    });
    document.querySelectorAll("[data-chat-emoji]").forEach(_0x2628f2 => {
      _0x2628f2.addEventListener("click", () => {
        _0x516c0e(_0x2628f2.dataset.chatEmoji);
        _0x31662a("chat-emoji-menu").hidden = true;
        _0x31662a("chat-emoji-toggle")?.setAttribute("aria-expanded", "false");
      });
    });
    _0x31662a("chat-profile-close")?.addEventListener("click", _0x972739);
    _0x31662a("chat-profile-message")?.addEventListener("click", () => {
      if (_0x2c6bce) {
        _0x33408e(_0x2c6bce);
      }
    });
    _0x31662a("chat-dm-new")?.addEventListener("click", _0x2a3c5b);
    const _0x510f66 = _0x31662a("chat-dm-collapse");
    const _0x412ba6 = _0x31662a("chat-dm-list");
    if (_0x510f66 && _0x412ba6) {
      const _0x1f08a3 = localStorage.getItem("alasis-chat-dms-collapsed") === "true";
      _0x412ba6.hidden = _0x1f08a3;
      _0x510f66.setAttribute("aria-expanded", String(!_0x1f08a3));
      _0x510f66.addEventListener("click", () => {
        const _0x977bb1 = _0x412ba6.hidden;
        _0x412ba6.hidden = !_0x977bb1;
        _0x510f66.setAttribute("aria-expanded", String(_0x977bb1));
        localStorage.setItem("alasis-chat-dms-collapsed", String(!_0x977bb1));
      });
    }
    _0x31662a("chat-file-toggle")?.addEventListener("click", () => _0x31662a("chat-file-input")?.click());
    _0x31662a("chat-file-input")?.addEventListener("change", async _0x1f5a56 => {
      await _0x87d508(_0x1f5a56.target.files);
      _0x1f5a56.target.value = "";
    });
    _0x31662a("chat-gif-toggle")?.addEventListener("click", () => {
      const _0x1eeeab = _0x31662a("chat-gif-picker");
      if (!_0x1eeeab) {
        return;
      }
      _0x1eeeab.hidden = !_0x1eeeab.hidden;
      _0x31662a("chat-gif-toggle").setAttribute("aria-expanded", String(!_0x1eeeab.hidden));
      if (!_0x1eeeab.hidden) {
        _0x31662a("chat-gif-search")?.focus();
        if (!_0x31662a("chat-gif-results")?.children.length) {
          _0x4fe574("");
        }
      }
    });
    _0x31662a("chat-gif-close")?.addEventListener("click", () => {
      _0x31662a("chat-gif-picker").hidden = true;
      _0x31662a("chat-gif-toggle").setAttribute("aria-expanded", "false");
    });
    let _0x12a9a8;
    _0x31662a("chat-gif-search")?.addEventListener("input", _0xb3ea41 => {
      clearTimeout(_0x12a9a8);
      const _0x229c43 = _0xb3ea41.target.value.trim();
      _0x12a9a8 = setTimeout(() => _0x4fe574(_0x229c43), 300);
    });
    _0x31662a("chat-group-settings-close")?.addEventListener("click", () => {
      _0x31662a("chat-group-settings").hidden = true;
    });
    _0x31662a("chat-group-settings-cancel")?.addEventListener("click", () => {
      _0x31662a("chat-group-settings").hidden = true;
    });
    _0x31662a("chat-group-settings-save")?.addEventListener("click", _0x197356);
    _0x31662a("chat-group-settings")?.addEventListener("click", _0x4dc797 => {
      if (_0x4dc797.target === _0x31662a("chat-group-settings")) {
        _0x31662a("chat-group-settings").hidden = true;
      }
    });
    _0x31662a("chat-dm-search")?.addEventListener("input", _0x4af4ca => _0xc57c77(_0x4af4ca.target.value));
    _0x31662a("chat-dm-group-mode")?.addEventListener("click", () => {
      _0x4b39e6 = true;
      _0x378657.clear();
      _0x31662a("chat-dm-picker-title").textContent = "Create group DM";
      _0x31662a("chat-dm-group-mode").hidden = true;
      _0x31662a("chat-dm-group-name").hidden = false;
      _0x31662a("chat-dm-group-create").hidden = false;
      _0x31662a("chat-dm-group-create").disabled = true;
      _0x31662a("chat-dm-group-create").textContent = "Create group";
      _0xc57c77(_0x31662a("chat-dm-search").value);
    });
    _0x31662a("chat-dm-group-create")?.addEventListener("click", _0x13dbef);
    _0x31662a("chat-dm-picker-close")?.addEventListener("click", () => {
      _0x31662a("chat-dm-picker").hidden = true;
      _0x31662a("chat-dm-search").hidden = false;
      _0x31662a("chat-dm-picker-title").textContent = "New message";
      _0x31662a("chat-dm-group-name").hidden = true;
      _0x31662a("chat-dm-group-create").hidden = true;
      _0x31662a("chat-dm-group-mode").hidden = false;
    });
    _0x31662a("chat-dm-safety-ack")?.addEventListener("click", async () => {
      if (!_0x75cc4b) {
        return;
      }
      const {
        error: _0x17650e
      } = await _0x4af781.from("alasis_dm_safety_acknowledgements").upsert({
        user_id: _0x75cc4b.id,
        acknowledged_at: new Date().toISOString()
      });
      if (_0x17650e) {
        _0x5f7272(_0x17650e.message);
        return;
      }
      _0x31662a("chat-dm-safety").hidden = true;
    });
    _0x31662a("chat-dm-blocked")?.addEventListener("click", _0x4d4b19);
    _0x31662a("chat-profile-overlay")?.addEventListener("click", _0x3adf69 => {
      if (_0x3adf69.target === _0x31662a("chat-profile-overlay")) {
        _0x972739();
      }
    });
    document.addEventListener("click", _0x25d9a2 => {
      const _0x3780cc = _0x31662a("chat-emoji-menu");
      if (_0x3780cc && !_0x3780cc.hidden && !_0x25d9a2.target.closest("#chat-emoji-menu, #chat-emoji-toggle")) {
        _0x3780cc.hidden = true;
        _0x31662a("chat-emoji-toggle")?.setAttribute("aria-expanded", "false");
      }
    });
    _0x31662a("chat-input")?.addEventListener("input", () => {
      const _0x30b342 = _0x31662a("chat-input");
      _0x30b342.style.height = "44px";
      _0x30b342.style.height = Math.min(_0x30b342.scrollHeight, 196) + "px";
      _0x543418();
      _0x30cfc9();
      _0x4a9e90();
    });
    _0x31662a("chat-input")?.addEventListener("blur", _0x58545a);
    _0x31662a("chat-input")?.addEventListener("click", _0x30cfc9);
    _0x31662a("chat-input")?.addEventListener("keyup", _0x4a4c59 => {
      if (!["ArrowUp", "ArrowDown", "Escape", "Enter"].includes(_0x4a4c59.key)) {
        _0x30cfc9();
      }
    });
    _0x31662a("chat-input")?.addEventListener("keydown", _0x42bad8 => {
      const _0xeb2e12 = _0x31662a("chat-mention-popup");
      if (_0xeb2e12 && !_0xeb2e12.hidden) {
        const _0x1379d8 = [..._0xeb2e12.querySelectorAll(".mention-option")];
        if (_0x42bad8.key === "ArrowDown" || _0x42bad8.key === "ArrowUp") {
          _0x42bad8.preventDefault();
          _0x852df6 = (_0x852df6 + (_0x42bad8.key === "ArrowDown" ? 1 : -1) + _0x1379d8.length) % _0x1379d8.length;
          _0x1379d8.forEach((_0x404d05, _0x1dbb5a) => _0x404d05.classList.toggle("active", _0x1dbb5a === _0x852df6));
          return;
        }
        if (_0x42bad8.key === "Enter" && !_0x42bad8.shiftKey) {
          _0x42bad8.preventDefault();
          _0x1379d8[_0x852df6]?.click();
          return;
        }
        if (_0x42bad8.key === "Escape") {
          _0x598497();
          return;
        }
      }
      if (_0x42bad8.key === "Enter" && !_0x42bad8.shiftKey) {
        _0x42bad8.preventDefault();
        _0x31662a("chat-composer").requestSubmit();
      }
    });
    _0x31662a("chat-messages")?.addEventListener("scroll", () => {
      const _0x525ade = _0x31662a("chat-messages");
      if (_0x525ade && _0x525ade.scrollTop < 50) {
        _0x3baee3();
      }
    });
    document.addEventListener("keydown", _0x3ebe26 => {
      if (_0x3ebe26.key === "Escape") {
        _0x972739();
        _0x31662a("chat-dm-picker").hidden = true;
        _0x31662a("chat-dm-safety").hidden = _0x31662a("chat-dm-safety").hidden;
        _0x59febc(false);
        _0x598497();
        const _0x26bc03 = _0x31662a("chat-emoji-menu");
        if (_0x26bc03) {
          _0x26bc03.hidden = true;
        }
        _0x31662a("chat-emoji-toggle")?.setAttribute("aria-expanded", "false");
      }
    });
    _0x4af781 = window.PortalAccount?.getClient();
    if (!_0x4af781 || !window.PortalAccount) {
      _0x56fcd3("Alasis account service could not be loaded.");
      return;
    }
    window.PortalAccount.onChange(_0x509251 => {
      if (_0x509251.authenticated && _0x509251.user) {
        _0x5078e4(_0x509251.user);
      } else if (_0x509251.status === "signed-out" || _0x509251.status === "unavailable") {
        _0x56fcd3();
      }
    });
  }
  const _0x306cd1 = {
    init: _0x43122c,
    enablePushNotifications: _0x3fd55d
  };
  return _0x306cd1;
})();