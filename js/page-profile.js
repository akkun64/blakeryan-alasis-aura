(() => {
  window.AlasisPageRuntime.mount({
    markup: "\n      <section id=\"view-account\" class=\"view active\">\n        <div class=\"account-shell\">\n          <div class=\"account-intro\">\n            <div class=\"account-icon\" data-icon=\"user-round\"></div>\n            <h2>PortalNetwork Account</h2>\n            <p>Sign in to customize your Alasis profile.</p>\n            <div class=\"account-status\" id=\"account-status\">Checking account…</div>\n            <div class=\"account-user\" id=\"account-user\" hidden></div>\n          </div>\n          <div class=\"account-actions\" id=\"account-actions\">\n            <button class=\"glass-btn primary\" id=\"account-sign-in\" type=\"button\"><span data-icon=\"log-in\"></span><span>Log in</span></button>\n            <button class=\"glass-btn\" id=\"account-sign-up\" type=\"button\"><span data-icon=\"user-round-plus\"></span><span>Create account</span></button>\n            <button class=\"glass-btn\" id=\"account-open\" type=\"button\"><span data-icon=\"external-link\"></span><span>PortalNetwork account</span></button>\n            <button class=\"glass-btn\" id=\"account-refresh\" type=\"button\"><span data-icon=\"refresh-cw\"></span><span>Refresh session</span></button>\n            \n          </div>\n\n          <section class=\"profile-config\" id=\"profile-config\" hidden>\n            <div class=\"profile-config-heading\">\n              <div><h3>Profile settings</h3><p>Set up how people see you across Alasis.</p></div>\n            </div>\n\n            <div class=\"profile-avatar-row\">\n              <div class=\"profile-avatar\" id=\"profile-avatar-preview\"><span data-icon=\"user-round\"></span></div>\n              <div class=\"profile-avatar-actions\">\n                <strong>Profile picture</strong>\n                <p>PNG, JPG, WebP, or GIF. Maximum 2 MB.</p>\n                <div class=\"profile-avatar-buttons\">\n                  <label class=\"glass-btn profile-upload\" for=\"profile-avatar-file\">Change picture</label>\n                  <button class=\"profile-text-btn\" id=\"profile-avatar-remove\" type=\"button\">Remove</button>\n                </div>\n                <input id=\"profile-avatar-file\" type=\"file\" accept=\"image/png,image/jpeg,image/webp,image/gif\" hidden>\n              </div>\n            </div>\n\n            <label class=\"profile-field\"><span>Display name</span><input id=\"profile-display-name\" maxlength=\"40\" autocomplete=\"nickname\" placeholder=\"Your display name\"></label>\n            <label class=\"profile-field\"><span>Username</span><input id=\"profile-username\" maxlength=\"25\" autocomplete=\"username\" placeholder=\"@username\"></label>\n            <p class=\"profile-help\" id=\"profile-username-help\">3–24 letters, numbers, or underscores. You can change your username once.</p>\n            <label class=\"profile-field\"><span>About you</span><textarea id=\"profile-bio\" maxlength=\"160\" rows=\"3\" placeholder=\"A little about yourself…\"></textarea><small class=\"profile-count\" id=\"profile-bio-count\">0/160</small></label>\n            <div class=\"profile-config-footer\"><span id=\"profile-save-status\" role=\"status\"></span><button class=\"glass-btn primary\" id=\"profile-save\" type=\"button\">Save changes</button></div>\n          </section>\n          <div class=\"profile-account-footer\" id=\"profile-account-footer\" hidden>\n            <button class=\"glass-btn danger\" id=\"account-sign-out\" type=\"button\"><span data-icon=\"log-out\"></span><span>Sign out</span></button>\n          </div>\n\n          <div id=\"account-auth\" class=\"account-auth\" hidden>\n            <div class=\"account-auth-title\" id=\"account-auth-title\">Log in</div>\n            <input id=\"account-name\" class=\"account-input\" type=\"text\" placeholder=\"Display name\" autocomplete=\"name\" hidden>\n            <input id=\"account-username\" class=\"account-input\" type=\"text\" placeholder=\"@username\" maxlength=\"25\" autocomplete=\"username\" autocapitalize=\"none\" spellcheck=\"false\" hidden>\n            <input id=\"account-email\" class=\"account-input\" type=\"email\" placeholder=\"Email\" autocomplete=\"email\">\n            <input id=\"account-password\" class=\"account-input\" type=\"password\" placeholder=\"Password\" autocomplete=\"current-password\">\n            <div id=\"account-auth-message\" class=\"account-auth-message\"></div>\n            <button class=\"glass-btn primary\" id=\"account-submit\">Log in</button>\n            <button class=\"glass-btn\" id=\"account-cancel\">Cancel</button>\n          </div>\n        </div>\n      </section>\n      <style>\n        .account-intro[hidden],.profile-config[hidden]{display:none}\n        .account-status,.account-user{display:none!important}\n        .account-shell.profile-active .account-intro{display:none}\n        .account-shell.profile-active #account-actions{display:none!important}\n        .profile-config{width:min(100%,720px);margin:12px auto 0;padding:0;text-align:left;background:transparent;border:0;border-radius:0;box-sizing:border-box}\n        .profile-account-footer{width:min(100%,680px);margin:22px auto 0;padding-top:16px;border-top:1px solid #ffffff18;display:flex;justify-content:flex-end}\n        .profile-account-footer[hidden]{display:none}\n        .profile-config-heading{display:flex;align-items:flex-start;justify-content:flex-start;margin-bottom:22px;padding-bottom:15px;border-bottom:1px solid #ffffff16}\n        .profile-config-heading h3{margin:0;color:#fff;font-size:17px;font-weight:650}\n        .profile-config-heading p{margin:5px 0 0;color:#ffffff80;font-size:12px}\n        .profile-avatar-row{display:flex;align-items:center;gap:16px;padding:0 0 22px;margin-bottom:20px;border-bottom:1px solid #ffffff16}\n        .profile-avatar{width:80px;height:80px;flex:none;border-radius:50%;display:grid;place-items:center;overflow:hidden;background:#ffffff0c;border:1px solid #ffffff24;color:#ffffff9c}\n        .profile-avatar img{width:100%;height:100%;object-fit:cover}\n        .profile-avatar-actions strong{display:block;color:#fff;font-size:13px}\n        .profile-avatar-actions p{margin:5px 0 9px;color:#ffffff70;font-size:11px}\n        .profile-avatar-buttons{display:flex;align-items:center;gap:12px}\n        .profile-upload{display:inline-flex;align-items:center;justify-content:center;cursor:pointer}\n        .profile-text-btn{border:0;background:none;color:#ffffff9c;font:inherit;font-size:12px;cursor:pointer}\n        .profile-field{display:flex;flex-direction:column;gap:7px;margin:14px 0;color:#ffffffc9;font-size:12px;font-weight:600}\n        .profile-field input,.profile-field textarea{width:100%;padding:11px 13px;box-sizing:border-box;border-radius:10px;border:1px solid #ffffff20;background:var(--input-bg,rgba(0,0,0,.28));color:var(--text,#fff);font:inherit;font-size:13px;outline:none;resize:vertical;transition:border-color .16s,background .16s}\n        .profile-field input{height:42px}\n        .profile-field input:focus,.profile-field textarea:focus{border-color:var(--accent,#8b7bff);background:var(--glass-bg-strong,rgba(0,0,0,.35))}\n        .profile-field input:disabled{opacity:.55;cursor:not-allowed}\n        .profile-help{margin:6px 0;color:#ffffff66;font-size:11px}\n        .profile-count{align-self:flex-end;color:#ffffff60;font-size:10px;font-weight:400}\n        .profile-config-footer{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:22px;padding-top:17px;border-top:1px solid #ffffff16}\n        #profile-save-status{color:#ffffff8c;font-size:12px}\n        #profile-save-status.error{color:#ff9696}\n        #profile-save:disabled{opacity:.55;cursor:wait}\n        .profile-upload{min-height:34px;padding:0 12px;font-size:12px}\n        .profile-text-btn{padding:7px 3px}\n        .profile-text-btn:hover{color:#fff}\n        .profile-account-footer .glass-btn{min-width:112px}\n        .profile-account-footer{align-items:center}\n        .profile-account-footer #account-sign-out{\n          display:inline-flex;align-items:center;justify-content:center;gap:8px;\n          min-width:124px;min-height:38px;padding:0 15px;\n          border:1px solid rgba(255,120,120,.28);border-radius:10px;\n          background:rgba(220,65,65,.09);color:#ffaaaa;\n          font:inherit;font-size:12px;font-weight:650;line-height:1;\n          cursor:pointer;transition:background .16s,border-color .16s,transform .16s,opacity .16s;\n        }\n        .profile-account-footer #account-sign-out [data-icon]{\n          display:inline-flex;align-items:center;justify-content:center;width:15px;height:15px;flex:none\n        }\n        .profile-account-footer #account-sign-out .lucide-icon{width:15px;height:15px}\n        .profile-account-footer #account-sign-out:hover:not(:disabled){\n          background:rgba(220,65,65,.17);border-color:rgba(255,120,120,.48);color:#ffd0d0\n        }\n        .profile-account-footer #account-sign-out:active:not(:disabled){transform:translateY(1px)}\n        .profile-account-footer #account-sign-out:focus-visible{outline:2px solid rgba(255,130,130,.8);outline-offset:3px}\n        .profile-account-footer #account-sign-out:disabled{opacity:.55;cursor:wait}\n\n        @media(max-width:520px){\n          .profile-avatar{width:64px;height:64px}\n          .profile-avatar-row{align-items:flex-start;gap:13px}\n          .profile-avatar-actions p{line-height:1.45}\n          .profile-config-footer{align-items:stretch;flex-direction:column}\n          .profile-config-footer button{width:100%}\n          .profile-account-footer{margin-top:18px}\n        }\n      </style>\n    ",
    scripts: ["/js/content-filter.js?v=1"],
    requiresAccount: true,
    init: () => {
      const _0x835b6e = document.querySelector(".account-shell");
      const _0x4a4eb4 = document.getElementById("profile-config");
      const _0x5cd206 = document.getElementById("profile-account-footer");
      const _0x33756a = document.getElementById("profile-display-name");
      const _0x4f2947 = document.getElementById("profile-username");
      const _0x93bd7a = document.getElementById("profile-username-help");
      const _0xd11dff = document.getElementById("profile-bio");
      const _0x51eeab = document.getElementById("profile-bio-count");
      const _0x19af20 = document.getElementById("profile-save-status");
      const _0x2108df = document.getElementById("profile-save");
      const _0x597bed = document.getElementById("profile-avatar-file");
      const _0x242a81 = document.getElementById("profile-avatar-preview");
      const _0xf32a9f = document.getElementById("profile-avatar-remove");
      let _0x1bff9c = null;
      let _0x264b0a = "";
      let _0x23d65b = null;
      let _0x2d582c = false;
      function _0x74c175(_0x517704, _0x19f753 = false) {
        _0x19af20.textContent = _0x517704;
        _0x19af20.classList.toggle("error", _0x19f753);
      }
      function _0x7e519f(_0x4a5ccc, _0x3df4bd = "") {
        _0x242a81.replaceChildren();
        const _0x5d6b92 = _0x4a5ccc || window.PortalAccount?.avatarUrl?.({
          ..._0x1bff9c,
          user_metadata: {
            ...(_0x1bff9c?.user_metadata || {}),
            username: _0x4f2947.value.trim() || _0x1bff9c?.user_metadata?.username || "",
            name: _0x33756a.value.trim() || _0x1bff9c?.user_metadata?.name || _0x3df4bd
          }
        }, _0x3df4bd) || "https://api.dicebear.com/10.x/blobs/svg?seed=" + encodeURIComponent(_0x3df4bd || "Alasis");
        if (_0x5d6b92) {
          const _0x123d79 = document.createElement("img");
          _0x123d79.src = _0x5d6b92;
          _0x123d79.alt = "Profile picture";
          _0x242a81.append(_0x123d79);
        } else {
          const _0x1f65bd = document.createElement("span");
          _0x1f65bd.dataset.icon = "user-round";
          _0x242a81.append(_0x1f65bd);
          window.NebulaIcons?.render?.(_0x242a81);
        }
      }
      window.PortalAccount?.onChange(_0x152f72 => {
        _0x1bff9c = _0x152f72.authenticated ? _0x152f72.user : null;
        _0x4a4eb4.hidden = !_0x1bff9c;
        _0x5cd206.hidden = !_0x1bff9c;
        _0x835b6e.classList.toggle("profile-active", !!_0x1bff9c);
        if (!_0x1bff9c) {
          return;
        }
        const _0x6c1ea0 = _0x1bff9c.user_metadata || {};
        _0x33756a.value = _0x6c1ea0.name || _0x6c1ea0.display_name || _0x6c1ea0.full_name || "";
        _0x4f2947.value = _0x6c1ea0.username || "";
        const _0x472352 = !!_0x6c1ea0.username_changed_at;
        _0x4f2947.disabled = _0x472352;
        _0x93bd7a.textContent = _0x472352 ? "Your one-time username change has already been used." : "3–24 letters, numbers, or underscores. You can change your username once.";
        _0xd11dff.value = _0x6c1ea0.bio || "";
        _0x51eeab.textContent = _0xd11dff.value.length + "/160";
        _0x264b0a = _0x6c1ea0.avatar_url || "";
        _0x23d65b = null;
        _0x2d582c = false;
        _0x597bed.value = "";
        _0x7e519f(_0x264b0a, _0x6c1ea0.username || _0x6c1ea0.name || _0x1bff9c.email);
        _0x74c175("");
      });
      _0xd11dff.addEventListener("input", () => {
        _0x51eeab.textContent = _0xd11dff.value.length + "/160";
      });
      _0x597bed.addEventListener("change", () => {
        const _0x49ab5d = _0x597bed.files?.[0];
        if (!_0x49ab5d) {
          return;
        }
        if (!["image/png", "image/jpeg", "image/webp", "image/gif"].includes(_0x49ab5d.type) || _0x49ab5d.size > 2097152) {
          _0x74c175("Choose a PNG, JPG, WebP, or GIF under 2 MB.", true);
          _0x597bed.value = "";
          return;
        }
        _0x23d65b = _0x49ab5d;
        _0x2d582c = false;
        _0x7e519f(URL.createObjectURL(_0x49ab5d), _0x4f2947.value || _0x33756a.value);
        _0x74c175("Picture selected. Save changes to upload it.");
      });
      _0xf32a9f.addEventListener("click", () => {
        _0x23d65b = null;
        _0x2d582c = true;
        _0x597bed.value = "";
        _0x264b0a = "";
        _0x7e519f("", _0x4f2947.value || _0x33756a.value);
        _0x74c175("Picture will be removed when you save.");
      });
      _0x2108df.addEventListener("click", async () => {
        if (!_0x1bff9c || _0x2108df.disabled) {
          return;
        }
        const _0x2189ea = _0x33756a.value.trim();
        const _0x412d98 = _0x4f2947.value.trim().replace(/^@/, "").toLowerCase();
        const _0x4d61fb = _0xd11dff.value.trim();
        const _0x16cfc5 = _0x1bff9c.user_metadata || {};
        if (!_0x2189ea) {
          return _0x74c175("Enter a display name.", true);
        }
        if (window.AlasisContentFilter?.isBlocked(_0x2189ea) || window.AlasisContentFilter?.isBlocked(_0x412d98) || window.AlasisContentFilter?.isBlocked(_0x4d61fb)) {
          return _0x74c175("That profile contains language that is not allowed.", true);
        }
        if (!_0x16cfc5.username && !/^[a-zA-Z0-9_]{3,24}$/.test(_0x412d98)) {
          return _0x74c175("Username must be 3–24 letters, numbers, or underscores.", true);
        }
        if (_0x16cfc5.username && !_0x16cfc5.username_changed_at && _0x412d98 !== _0x16cfc5.username && !/^[a-zA-Z0-9_]{3,24}$/.test(_0x412d98)) {
          return _0x74c175("Username must be 3–24 letters, numbers, or underscores.", true);
        }
        if (_0x16cfc5.username_changed_at && _0x412d98 !== _0x16cfc5.username) {
          return _0x74c175("Your one-time username change has already been used.", true);
        }
        _0x2108df.disabled = true;
        _0x74c175("Saving…");
        try {
          const _0x4a14e1 = window.PortalAccount.getClient();
          let _0x21c380 = _0x2d582c ? "" : _0x264b0a;
          if (_0x23d65b) {
            const _0x2c58d8 = _0x23d65b.type === "image/png" ? "png" : _0x23d65b.type === "image/gif" ? "gif" : _0x23d65b.type === "image/webp" ? "webp" : "jpg";
            const _0x57fd11 = _0x1bff9c.id + "/" + crypto.randomUUID() + "." + _0x2c58d8;
            const {
              error: _0x27fa1d
            } = await _0x4a14e1.storage.from("alasis-avatars").upload(_0x57fd11, _0x23d65b, {
              cacheControl: "3600",
              contentType: _0x23d65b.type,
              upsert: false
            });
            if (_0x27fa1d) {
              throw _0x27fa1d;
            }
            _0x21c380 = _0x4a14e1.storage.from("alasis-avatars").getPublicUrl(_0x57fd11).data.publicUrl;
          }
          const _0x5defa3 = {
            ..._0x16cfc5
          };
          _0x5defa3.name = _0x2189ea;
          _0x5defa3.display_name = _0x2189ea;
          _0x5defa3.full_name = _0x2189ea;
          _0x5defa3.username = _0x412d98;
          _0x5defa3.bio = _0x4d61fb;
          _0x5defa3.avatar_url = _0x21c380;
          const _0x4105f1 = _0x5defa3;
          const _0x169848 = {
            data: _0x4105f1
          };
          const {
            error: _0x2ee2db
          } = await _0x4a14e1.auth.updateUser(_0x169848);
          if (_0x2ee2db) {
            throw _0x2ee2db;
          }
          await window.PortalAccount.refresh();
          _0x264b0a = _0x21c380;
          _0x23d65b = null;
          _0x2d582c = false;
          _0x74c175("Profile saved.");
        } catch (_0x534642) {
          _0x74c175(_0x534642?.message || "Could not save profile.", true);
        } finally {
          _0x2108df.disabled = false;
        }
      });
    }
  });
})();