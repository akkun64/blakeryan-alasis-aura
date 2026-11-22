window.PortalAccount = (() => {
  const _0x3512db = "https://actfkbpcqopilqrfktwi.supabase.co";
  const _0x533792 = "sb_publishable__MN8oQdqbO-T0yU8C3HDjQ_66_z1mpD";
  const _0x2375cc = "portalnetwork_auth_";
  const _0x473a8a = 1800;
  const _0x14a713 = location.hostname.toLowerCase();
  const _0x469327 = _0x14a713 === "portal-network.com" || _0x14a713.endsWith(".portal-network.com");
  function _0x17e6d2(_0x3d95f4, _0x4a6101) {
    document.cookie = _0x3d95f4 + "=" + encodeURIComponent(_0x4a6101) + "; domain=.portal-network.com; path=/; max-age=31536000; SameSite=Lax; Secure";
  }
  function _0x295e5b(_0x5bdd5f) {
    const _0x2b16d8 = _0x5bdd5f + "=";
    for (const _0x30c70e of document.cookie.split("; ")) {
      if (_0x30c70e.indexOf(_0x2b16d8) === 0) {
        try {
          return decodeURIComponent(_0x30c70e.slice(_0x2b16d8.length));
        } catch {}
      }
    }
    return null;
  }
  function _0x225d23(_0x401e85) {
    document.cookie = _0x401e85 + "=; domain=.portal-network.com; path=/; max-age=0; SameSite=Lax; Secure";
  }
  function _0x445424(_0x284351) {
    return _0x2375cc + encodeURIComponent(_0x284351);
  }
  const _0x43e659 = {
    getItem(_0x440ba8) {
      const _0x44665e = _0x445424(_0x440ba8);
      const _0x4f4a0c = Number(_0x295e5b(_0x44665e + ".count") || 0);
      if (!_0x4f4a0c) {
        return null;
      }
      let _0x3a15fe = "";
      for (let _0x453fb3 = 0; _0x453fb3 < _0x4f4a0c; _0x453fb3++) {
        const _0x52dcdd = _0x295e5b(_0x44665e + "." + _0x453fb3);
        if (_0x52dcdd === null) {
          return null;
        }
        _0x3a15fe += _0x52dcdd;
      }
      return _0x3a15fe || null;
    },
    setItem(_0x3af8ee, _0x2eacba) {
      const _0x187585 = _0x445424(_0x3af8ee);
      const _0x5e0c13 = Number(_0x295e5b(_0x187585 + ".count") || 0);
      for (let _0x58f90c = 0; _0x58f90c < _0x5e0c13; _0x58f90c++) {
        _0x225d23(_0x187585 + "." + _0x58f90c);
      }
      if (_0x2eacba == null) {
        _0x225d23(_0x187585 + ".count");
        return;
      }
      const _0x5e2db7 = String(_0x2eacba);
      const _0x98fa82 = Math.ceil(_0x5e2db7.length / _0x473a8a) || 1;
      for (let _0xf4152d = 0; _0xf4152d < _0x98fa82; _0xf4152d++) {
        _0x17e6d2(_0x187585 + "." + _0xf4152d, _0x5e2db7.slice(_0xf4152d * _0x473a8a, (_0xf4152d + 1) * _0x473a8a));
      }
      _0x17e6d2(_0x187585 + ".count", String(_0x98fa82));
    },
    removeItem(_0xae9b2c) {
      const _0x478766 = _0x445424(_0xae9b2c);
      const _0xe71632 = Number(_0x295e5b(_0x478766 + ".count") || 0);
      for (let _0x4cddde = 0; _0x4cddde < _0xe71632; _0x4cddde++) {
        _0x225d23(_0x478766 + "." + _0x4cddde);
      }
      _0x225d23(_0x478766 + ".count");
    }
  };
  const _0x193d2c = _0x469327 ? _0x43e659 : window.localStorage;
  const _0x1fd7a4 = {
    storage: _0x193d2c,
    storageKey: "portalnetwork-auth",
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true
  };
  const _0x27daaa = {
    auth: _0x1fd7a4
  };
  const _0x475d9b = window.supabase?.createClient(_0x3512db, _0x533792, _0x27daaa);
  let _0x2fd378 = {
    status: "checking",
    authenticated: false,
    user: null
  };
  const _0x12aadf = new Set();
  let _0x7b51e8 = null;
  let _0x5b7407 = null;
  let _0x2133f7 = false;
  function _0xaf56ff() {
    _0x12aadf.forEach(_0x51d04c => _0x51d04c(_0x2fd378));
  }
  function _0x2c7f8a(_0x3795c8) {
    if (!_0x475d9b) {
      return;
    }
    const _0x56cf8e = _0x3795c8?.authenticated ? _0x3795c8.user : null;
    if (_0x56cf8e?.id && _0x5b7407 === _0x56cf8e.id && _0x7b51e8) {
      return;
    }
    if (_0x7b51e8) {
      const _0x3e96f4 = _0x7b51e8;
      _0x7b51e8 = null;
      _0x5b7407 = null;
      _0x475d9b.removeChannel(_0x3e96f4);
      window.dispatchEvent(new Event("alasis-presence-change"));
    }
    if (!_0x56cf8e?.id) {
      return;
    }
    _0x5b7407 = _0x56cf8e.id;
    const _0x557195 = _0x56cf8e.user_metadata || {};
    const _0xe2693e = String(_0x557195.display_name || _0x557195.name || _0x557195.full_name || _0x557195.username || _0x56cf8e.email?.split("@")[0] || "Alasis user").trim().slice(0, 40);
    const _0x563223 = String(_0x557195.username || _0x557195.preferred_username || "").trim().slice(0, 24);
    const _0x59f84a = String(_0x557195.avatar_url || "").trim() || "https://api.dicebear.com/10.x/blobs/svg?seed=" + encodeURIComponent(_0xe2693e);
    const _0x415542 = {
      key: _0x56cf8e.id
    };
    const _0x4dc0f2 = {
      private: true,
      presence: _0x415542
    };
    const _0x4fa62b = {
      config: _0x4dc0f2
    };
    const _0x28db76 = _0x475d9b.channel("alasis-chat-presence", _0x4fa62b);
    _0x7b51e8 = _0x28db76;
    _0x28db76.on("presence", {
      event: "sync"
    }, () => window.dispatchEvent(new Event("alasis-presence-change"))).on("presence", {
      event: "join"
    }, () => window.dispatchEvent(new Event("alasis-presence-change"))).on("presence", {
      event: "leave"
    }, () => window.dispatchEvent(new Event("alasis-presence-change"))).subscribe(async _0x173804 => {
      if (_0x173804 === "SUBSCRIBED" && _0x7b51e8 === _0x28db76) {
        try {
          await _0x28db76.track({
            user_id: _0x56cf8e.id,
            username: _0xe2693e,
            handle: _0x563223,
            avatar_url: _0x59f84a,
            online_at: new Date().toISOString()
          });
          window.dispatchEvent(new Event("alasis-presence-change"));
        } catch (_0xf78092) {
          console.warn("[Alasis presence] Could not publish online status:", _0xf78092);
        }
      }
    });
  }
  function _0x1e471(_0x4642cf) {
    _0x2fd378 = _0x4642cf;
    window.setTimeout(() => {
      if (_0x2fd378 === _0x4642cf) {
        _0x2c7f8a(_0x4642cf);
      }
    }, 0);
    _0xaf56ff();
  }
  async function _0x4152df() {
    if (!_0x475d9b) {
      _0x1e471({
        status: "unavailable",
        authenticated: false,
        user: null
      });
      return _0x2fd378;
    }
    _0x1e471({
      ..._0x2fd378,
      status: "checking"
    });
    try {
      const {
        data: _0x1ad0f0,
        error: _0x334201
      } = await _0x475d9b.auth.getSession();
      if (_0x334201) {
        throw _0x334201;
      }
      const _0x15cc6d = _0x1ad0f0.session;
      _0x1e471({
        status: _0x15cc6d ? "authenticated" : "signed-out",
        authenticated: !!_0x15cc6d,
        user: _0x15cc6d?.user || null
      });
    } catch {
      _0x1e471({
        status: "unavailable",
        authenticated: false,
        user: null
      });
    }
    return _0x2fd378;
  }
  function _0x5bee3d() {
    const _0x4b4c62 = document.querySelector("#side-nav [data-view=\"account\"]");
    if (_0x4b4c62 && !document.getElementById("view-account")?.classList.contains("active")) {
      _0x4b4c62.click();
    }
    window.setTimeout(() => {
      document.getElementById("account-sign-in")?.click();
    }, 0);
  }
  function _0xd63a97() {
    const _0x295ae2 = location.origin + location.pathname + "#account";
    return "https://www.portal-network.com/signup?redirect=" + encodeURIComponent(_0x295ae2);
  }
  async function _0x5bcc5b() {
    if (!_0x475d9b) {
      return;
    }
    const {
      error: _0x186ca4
    } = await _0x475d9b.auth.signOut();
    if (_0x186ca4) {
      throw _0x186ca4;
    }
    await _0x4152df();
  }
  function _0x4098bc(_0x1eebdc) {
    _0x12aadf.add(_0x1eebdc);
    _0x1eebdc(_0x2fd378);
    return () => _0x12aadf.delete(_0x1eebdc);
  }
  function _0x505728() {
    return _0x2fd378;
  }
  function _0xfa88af(_0x143581, _0x1d4704 = "") {
    const _0xaf1543 = _0x143581?.user_metadata || {};
    const _0x3f814d = String(_0xaf1543.avatar_url || "").trim();
    if (_0x3f814d) {
      return _0x3f814d;
    }
    const _0x266b65 = _0xaf1543.display_name || _0xaf1543.name || _0xaf1543.full_name || _0xaf1543.username || _0x1d4704 || _0x143581?.email?.split("@")[0] || _0x143581?.id || "Alasis";
    return "https://api.dicebear.com/10.x/blobs/svg?seed=" + encodeURIComponent(_0x266b65);
  }
  async function _0x8c696b() {
    if (!_0x475d9b) {
      return null;
    }
    const {
      data: _0x44e59a,
      error: _0x3ef077
    } = await _0x475d9b.auth.getSession();
    if (_0x3ef077) {
      throw _0x3ef077;
    }
    let _0x579f61 = _0x44e59a.session;
    if (!_0x579f61?.access_token) {
      return null;
    }
    let _0x137012 = Number(_0x579f61.expires_at || 0);
    if (!_0x137012) {
      try {
        const _0x12d61d = JSON.parse(atob(_0x579f61.access_token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
        _0x137012 = Number(_0x12d61d.exp || 0);
      } catch {}
    }
    if (!_0x137012 || _0x137012 <= Math.floor(Date.now() / 1000) + 90) {
      const _0x4bd1f8 = await _0x475d9b.auth.refreshSession();
      if (_0x4bd1f8.error) {
        throw _0x4bd1f8.error;
      }
      _0x579f61 = _0x4bd1f8.data.session;
    }
    return _0x579f61?.access_token || null;
  }
  function _0xad0bd9() {
    const _0x13347c = document.getElementById("account-status");
    const _0x2906d4 = document.getElementById("account-user");
    const _0x2ae12c = document.getElementById("account-sign-in");
    const _0x2e94db = document.getElementById("account-sign-up");
    const _0x7ea9e = document.getElementById("account-sign-out");
    const _0x5a9113 = document.getElementById("account-auth");
    const _0x2e7ee7 = document.getElementById("account-auth-title");
    const _0xcfede4 = document.getElementById("account-name");
    const _0x585833 = document.getElementById("account-username");
    const _0x1adb82 = document.getElementById("account-email");
    const _0x5c4f52 = document.getElementById("account-password");
    const _0x56517f = document.getElementById("account-auth-message");
    const _0x28eee6 = document.getElementById("account-submit");
    if (!_0x13347c || !_0x2906d4 || !_0x2ae12c || !_0x5a9113 || _0x2133f7) {
      return;
    }
    _0x2133f7 = true;
    let _0x5a2cf9 = "login";
    function _0x414ae9(_0x16cf07) {
      _0x5a2cf9 = _0x16cf07;
      _0x5a9113.hidden = false;
      _0x2e7ee7.textContent = _0x5a2cf9 === "signup" ? "Create a PortalNetwork account" : "Log in";
      _0xcfede4.hidden = _0x5a2cf9 !== "signup";
      _0xcfede4.required = _0x5a2cf9 === "signup";
      _0x585833.hidden = _0x5a2cf9 !== "signup";
      _0x585833.required = _0x5a2cf9 === "signup";
      _0x585833.value = "";
      _0x5c4f52.autocomplete = _0x5a2cf9 === "signup" ? "new-password" : "current-password";
      _0x28eee6.textContent = _0x5a2cf9 === "signup" ? "Create account" : "Log in";
      _0x56517f.textContent = "";
      _0x2ae12c.hidden = true;
      _0x2e94db.hidden = true;
      (_0x5a2cf9 === "signup" ? _0xcfede4 : _0x1adb82).focus();
    }
    _0x4098bc(_0x536450 => {
      const _0x5c898a = _0x536450.status === "checking";
      _0x2ae12c.hidden = _0x5c898a || _0x536450.authenticated;
      if (_0x2e94db) {
        _0x2e94db.hidden = _0x5c898a || _0x536450.authenticated;
      }
      if (_0x7ea9e) {
        _0x7ea9e.hidden = _0x5c898a || !_0x536450.authenticated;
      }
      if (_0x5c898a) {
        _0x13347c.textContent = "Checking PortalNetwork session…";
        _0x2906d4.hidden = true;
        return;
      }
      if (_0x536450.authenticated) {
        const _0x129451 = _0x536450.user?.email || _0x536450.user?.user_metadata?.name || _0x536450.user?.user_metadata?.full_name || "PortalNetwork account";
        _0x13347c.textContent = "Signed in";
        _0x2906d4.textContent = _0x129451;
        _0x2906d4.hidden = false;
        _0x5a9113.hidden = true;
        _0x56517f.textContent = "";
        return;
      }
      _0x13347c.textContent = _0x536450.status === "unavailable" ? "The account service could not be reached." : "Not signed in";
      _0x2906d4.hidden = true;
    });
    _0x2ae12c.onclick = () => _0x414ae9("login");
    _0x2e94db?.addEventListener("click", () => _0x414ae9("signup"));
    document.getElementById("account-open")?.addEventListener("click", () => {
      window.location.href = _0xd63a97();
    });
    document.getElementById("account-cancel")?.addEventListener("click", () => {
      _0x5a9113.hidden = true;
      _0x56517f.textContent = "";
      _0x2ae12c.hidden = false;
      if (_0x2e94db) {
        _0x2e94db.hidden = false;
      }
    });
    async function _0x4db8ba() {
      if (!_0x475d9b || _0x28eee6.disabled) {
        return;
      }
      _0x28eee6.disabled = true;
      _0x56517f.textContent = "";
      try {
        if (_0x5a2cf9 === "signup") {
          const _0x14331f = _0x585833.value.trim().replace(/^@/, "").toLowerCase();
          if (!_0xcfede4.value.trim()) {
            _0x56517f.textContent = "Enter a display name.";
            return;
          }
          if (!/^[a-z0-9_]{3,24}$/.test(_0x14331f)) {
            _0x56517f.textContent = "Your @username must be 3–24 letters, numbers, or underscores.";
            return;
          }
          if (window.AlasisContentFilter?.isBlocked(_0xcfede4.value)) {
            _0x56517f.textContent = "That display name contains language that is not allowed.";
            return;
          }
          if (window.AlasisContentFilter?.isBlocked(_0x14331f)) {
            _0x56517f.textContent = "That username contains language that is not allowed.";
            return;
          }
          const {
            data: _0x429617,
            error: _0x5a65d0
          } = await _0x475d9b.auth.signUp({
            email: _0x1adb82.value.trim(),
            password: _0x5c4f52.value,
            options: {
              data: {
                name: _0xcfede4.value.trim(),
                username: _0x14331f
              },
              emailRedirectTo: location.origin + location.pathname + "#account"
            }
          });
          if (_0x5a65d0) {
            throw _0x5a65d0;
          }
          if (!_0x429617.session) {
            _0x56517f.textContent = "Check your email to confirm your account.";
          } else {
            _0x5a9113.hidden = true;
            await _0x4152df();
          }
        } else {
          const {
            error: _0x1a0b9a
          } = await _0x475d9b.auth.signInWithPassword({
            email: _0x1adb82.value.trim(),
            password: _0x5c4f52.value
          });
          if (_0x1a0b9a) {
            throw _0x1a0b9a;
          }
          _0x5a9113.hidden = true;
          await _0x4152df();
        }
      } catch (_0x4392bd) {
        _0x56517f.textContent = _0x4392bd?.message || "Authentication failed.";
      } finally {
        _0x28eee6.disabled = false;
      }
    }
    _0x28eee6?.addEventListener("click", _0x4db8ba);
    [_0x1adb82, _0x5c4f52, _0xcfede4, _0x585833].forEach(_0x534564 => _0x534564?.addEventListener("keydown", _0x3270aa => {
      if (_0x3270aa.key === "Enter") {
        _0x3270aa.preventDefault();
        _0x4db8ba();
      }
    }));
    document.getElementById("account-refresh")?.addEventListener("click", _0x4152df);
    _0x7ea9e?.addEventListener("click", async () => {
      _0x7ea9e.disabled = true;
      try {
        await _0x5bcc5b();
      } catch (_0x5961ba) {
        _0x56517f.textContent = _0x5961ba?.message || "Could not sign out.";
      } finally {
        _0x7ea9e.disabled = false;
      }
    });
  }
  _0xad0bd9();
  if (!_0x2133f7 && document.body) {
    const _0x2fa5c3 = new MutationObserver(() => {
      _0xad0bd9();
      if (_0x2133f7) {
        _0x2fa5c3.disconnect();
      }
    });
    _0x2fa5c3.observe(document.body, {
      childList: true,
      subtree: true
    });
  }
  if (_0x475d9b) {
    _0x475d9b.auth.onAuthStateChange((_0x9e3d3b, _0x539924) => {
      const _0x1f93e8 = {
        status: _0x539924 ? "authenticated" : "signed-out",
        authenticated: !!_0x539924,
        user: _0x539924?.user || null
      };
      _0x1e471(_0x1f93e8);
    });
  }
  _0x4152df();
  setTimeout(_0x4152df, 750);
  return {
    refresh: _0x4152df,
    signIn: _0x5bee3d,
    accountPage: _0xd63a97,
    signOut: _0x5bcc5b,
    onChange: _0x4098bc,
    get: _0x505728,
    getAccessToken: _0x8c696b,
    avatarUrl: _0xfa88af,
    getClient: () => _0x475d9b,
    getPresenceState: () => _0x7b51e8?.presenceState?.() || {}
  };
})();