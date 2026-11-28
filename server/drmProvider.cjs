var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src-server/drmProvider.ts
var drmProvider_exports = {};
__export(drmProvider_exports, {
  default: () => drmProvider_default,
  drmProvider: () => drmProvider
});
module.exports = __toCommonJS(drmProvider_exports);
var DEFAULT_QQ_SCRIPTS = {
  demuxKernelUrl: "https://vm.gtimg.cn/thumbplayer/core/1.72.0/demux2fmp4-kernel.js",
  hlsKernelUrl: "https://vm.gtimg.cn/thumbplayer/core/1.72.0/txhlsjs-kernel.js",
  superPlayerUrl: "https://vm.gtimg.cn/thumbplayer/superplayer/1.80.0/superplayer-txv-light.js",
  loginCoreUrl: "https://vfiles.gtimg.cn/tvideo_v1/script/play_optimize/txv.core.js"
};
var qqScriptsCache = null;
var SCRIPT_CACHE_TTL_MS = 6 * 3600 * 1e3;
async function resolveQQVideoScripts() {
  if (qqScriptsCache && Date.now() - qqScriptsCache.at < SCRIPT_CACHE_TTL_MS) {
    return qqScriptsCache.scripts;
  }
  const resolved = { ...DEFAULT_QQ_SCRIPTS };
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch("https://v.qq.com/x/cover/mzc00200p51jpn7.html", {
      headers: {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"
      },
      signal: controller.signal
    });
    clearTimeout(timer);
    if (res.ok) {
      const html = await res.text();
      const spMatch = html.match(/((?:https?:)?\/\/vm\.gtimg\.cn\/thumbplayer\/superplayer\/[^"'\s<>]+\.js)/i);
      const dmMatch = html.match(/((?:https?:)?\/\/vm\.gtimg\.cn\/thumbplayer\/core\/[^"'\s<>]*demux2fmp4[^"'\s<>]*\.js)/i);
      const hlsMatch = html.match(/((?:https?:)?\/\/vm\.gtimg\.cn\/thumbplayer\/core\/[^"'\s<>]*txhlsjs[^"'\s<>]*\.js)/i);
      if (spMatch?.[1]) resolved.superPlayerUrl = spMatch[1].startsWith("//") ? `https:${spMatch[1]}` : spMatch[1];
      if (dmMatch?.[1]) resolved.demuxKernelUrl = dmMatch[1].startsWith("//") ? `https:${dmMatch[1]}` : dmMatch[1];
      if (hlsMatch?.[1]) resolved.hlsKernelUrl = hlsMatch[1].startsWith("//") ? `https:${hlsMatch[1]}` : hlsMatch[1];
    }
  } catch {
  }
  qqScriptsCache = { at: Date.now(), scripts: resolved };
  return resolved;
}
function cookieValue(cookies, name) {
  return cookies.find((c) => c.name === name && c.value.trim())?.value.trim() || "";
}
function safeJson(val) {
  return JSON.stringify(val).replace(/</g, "\\u003c");
}
function escapeHtmlAttr(val) {
  return val.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
var QQVIDEO_DRM_PROVIDER = {
  id: "qqvideo",
  displayName: "\u817E\u8BAF\u89C6\u9891",
  origin: "https://v.qq.com",
  cookieDomains: ["qq.com", "v.qq.com", "video.qq.com"],
  authCookieNames: [
    "vqq_vusession",
    "vusession",
    "vqq_access_token",
    "vqq_refresh_token",
    "vqq_vuserid",
    "vqq_openid",
    "vqq_appid",
    "main_login"
  ],
  resolveScripts: resolveQQVideoScripts,
  evaluateAuthCookies(cookies) {
    const sessionToken = cookieValue(cookies, "vqq_vusession") || cookieValue(cookies, "vusession");
    const vuserid = cookieValue(cookies, "vqq_vuserid");
    const mainLogin = cookieValue(cookies, "main_login");
    const loggedIn = Boolean(sessionToken && (vuserid || sessionToken.length > 8));
    return {
      provider: "qqvideo",
      loggedIn,
      userId: vuserid || void 0,
      loginType: mainLogin || void 0,
      vipLabel: loggedIn ? "\u817E\u8BAF\u89C6\u9891\u8D26\u53F7\u5DF2\u6388\u6743" : void 0
    };
  },
  buildKernelHtml(req, scripts) {
    const s = { ...DEFAULT_QQ_SCRIPTS, ...scripts };
    const initCfgJson = safeJson({
      provider: "qqvideo",
      mediaId: req.mediaId,
      collectionId: req.collectionId || "",
      quality: req.quality || "fhd",
      startSeconds: Number.isFinite(req.startSeconds) ? Math.max(0, Number(req.startSeconds)) : 0
    });
    return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>CoraOS DRM Underlay \xB7 QQVideo</title>
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    background: #000000 !important;
  }
  #player {
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    background: #000000;
    overflow: hidden;
  }
  #player video {
    width: 100% !important;
    height: 100% !important;
    object-fit: contain !important;
    background: #000000 !important;
  }
  /* \u9690\u85CF\u5B98\u65B9\u5185\u6838\u6B8B\u7559\u63A7\u4EF6\u4E0E\u63D0\u793A\uFF0C\u64AD\u63A7\u5B8C\u5168\u7531\u4E0A\u5C42 @cora/sdk TVVideoPlayer \u63A5\u7BA1 */
  [class*="txp_ctrl"], [class*="txp-ctrl"], .txp_center_play, .txp_water_mark,
  .txp_context_menu, [class*="txp_popup"], [class*="txp_tips"], [class*="txp_loading"],
  [class*="txp_error"], .txp_poster, .txp_none, .txp_ad_container {
    display: none !important;
    opacity: 0 !important;
    pointer-events: none !important;
  }
</style>
</head>
<body>
<div id="player"></div>
<script src="${escapeHtmlAttr(s.demuxKernelUrl)}"></script>
<script src="${escapeHtmlAttr(s.hlsKernelUrl)}"></script>
<script src="${escapeHtmlAttr(s.superPlayerUrl)}"></script>
<script>
(function () {
  var Bridge = window.coraDrmKernel;
  var initialReq = ${initCfgJson};
  var sp = null;
  var activeReq = initialReq;
  var lastVidEl = null;
  var pendingSeekSec = 0;
  var endedSent = false;
  var errorMsg = null;

  var DEFN_LABELS = {
    sd: "\u6D41\u7545 270P",
    hd: "\u9AD8\u6E05 480P",
    shd: "\u8D85\u6E05 720P",
    fhd: "\u84DD\u5149 1080P",
    uhd: "\u81FB\u5F69 4K",
    hdr10: "HDR10",
    dolby: "\u675C\u6BD4\u89C6\u754C"
  };

  function findVideo() {
    var list = document.querySelectorAll("#player video, video");
    for (var i = 0; i < list.length; i++) {
      if (list[i].readyState > 0 || list[i].src || list[i].currentSrc) return list[i];
    }
    return list[0] || null;
  }

  function mapQualities() {
    try {
      var list = sp && sp.levelList;
      if (Array.isArray(list) && list.length > 0) {
        var out = [];
        for (var i = 0; i < list.length; i++) {
          var item = list[i];
          var id = typeof item === "string" ? item : (item && (item.defn || item.id || item.name)) || "";
          if (!id) continue;
          var label = (item && (item.cname || item.name)) || DEFN_LABELS[id] || id.toUpperCase();
          out.push({ id: String(id), label: String(label), vipOnly: Boolean(item && item.vip) });
        }
        if (out.length > 0) return out;
      }
    } catch (e) {}
    return [
      { id: "sd", label: "\u6D41\u7545 270P" },
      { id: "hd", label: "\u9AD8\u6E05 480P" },
      { id: "shd", label: "\u8D85\u6E05 720P" },
      { id: "fhd", label: "\u84DD\u5149 1080P" }
    ];
  }

  function bindVideoEvents(v) {
    if (!v || v === lastVidEl) return;
    lastVidEl = v;
    v.muted = false;
    v.volume = 1;
    v.addEventListener("loadedmetadata", function () {
      errorMsg = null;
      endedSent = false;
      v.muted = false;
      if (pendingSeekSec > 3 && (!Number.isFinite(v.duration) || pendingSeekSec < v.duration - 8)) {
        try {
          if (sp && typeof sp.seek === "function") sp.seek(pendingSeekSec);
          else v.currentTime = pendingSeekSec;
        } catch (e) {}
        pendingSeekSec = 0;
      }
      pushTick();
    });
    v.addEventListener("canplay", function () {
      v.muted = false;
      if (v.paused) v.play().catch(function () {});
      pushTick();
    });
    v.addEventListener("play", pushTick);
    v.addEventListener("pause", pushTick);
    v.addEventListener("seeking", pushTick);
    v.addEventListener("seeked", pushTick);
    v.addEventListener("waiting", pushTick);
    v.addEventListener("playing", function () {
      errorMsg = null;
      pushTick();
    });
    v.addEventListener("ended", function () {
      endedSent = true;
      pushTick();
    });
  }

  function pushTick() {
    if (!Bridge || typeof Bridge.sendTick !== "function") return;
    var v = findVideo();
    if (v) bindVideoEvents(v);
    var cur = 0;
    var dur = 0;
    var rate = 1;
    var playing = false;
    var buffering = true;
    var activeQuality = (activeReq && activeReq.quality) || "fhd";
    var previewDur = 0;

    try {
      if (sp) {
        if (typeof sp.playtime === "number" && Number.isFinite(sp.playtime)) cur = sp.playtime;
        if (typeof sp.duration === "number" && Number.isFinite(sp.duration)) dur = sp.duration;
        if (typeof sp.level === "string" && sp.level) activeQuality = sp.level;
        if (typeof sp.previewDuration === "number" && sp.previewDuration > 0) previewDur = sp.previewDuration;
      }
    } catch (e) {}

    if (v) {
      if (Number.isFinite(v.currentTime) && v.currentTime > 0) cur = v.currentTime;
      if (Number.isFinite(v.duration) && v.duration > 0) dur = v.duration;
      if (Number.isFinite(v.playbackRate) && v.playbackRate > 0) rate = v.playbackRate;
      playing = !v.paused && !v.ended && v.readyState >= 2;
      buffering = v.readyState < 3 && !v.ended && !errorMsg;
      if (v.ended) endedSent = true;
    }

    Bridge.sendTick({
      isActive: true,
      provider: "qqvideo",
      mediaId: activeReq ? activeReq.mediaId : null,
      isPlaying: playing,
      isBuffering: buffering,
      currentTime: cur,
      duration: dur,
      playbackRate: rate,
      activeQuality: activeQuality,
      qualities: mapQualities(),
      isPreview: previewDur > 0,
      previewDurationSec: previewDur,
      ended: endedSent,
      error: errorMsg
    });
  }

  function ensurePlayer() {
    if (sp) return sp;
    if (!window.SuperPlayerExport || !window.SuperPlayerExport.default) {
      throw new Error("\u817E\u8BAF\u5B98\u65B9\u89E3\u7801\u5185\u6838\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5");
    }
    var SP = window.SuperPlayerExport.default;
    sp = new SP({
      container: "#player",
      autoplay: true,
      disablePoster: true,
      disableCtrlbar: true,
      disableErrorPage: true,
      disableTips: true,
      disableLoading: true,
      disableCtxMenu: true,
      disableWatermark: true,
      muted: false
    });
    if (typeof sp.on === "function") {
      sp.on("error", function (ev) {
        var msg = (ev && (ev.message || ev.msg || ev.code)) ? String(ev.message || ev.msg || ev.code) : "\u89C6\u9891\u64AD\u653E\u5931\u8D25";
        errorMsg = "\u817E\u8BAF\u5185\u6838\u64AD\u653E\u53D7\u9650\u6216\u52A0\u8F7D\u5931\u8D25 (" + msg + ")";
        pushTick();
      });
      sp.on("ended", function () {
        endedSent = true;
        pushTick();
      });
    }
    return sp;
  }

  function loadMedia(req) {
    activeReq = req || initialReq;
    endedSent = false;
    errorMsg = null;
    pendingSeekSec = Number(activeReq.startSeconds || 0) > 3 ? Number(activeReq.startSeconds) : 0;
    try {
      var player = ensurePlayer();
      player.play(
        {
          vid: activeReq.mediaId,
          cid: activeReq.collectionId || ""
        },
        {
          videoReqInfoParam: {
            defn: activeReq.quality || "fhd"
          },
          startTime: pendingSeekSec
        }
      );
      pushTick();
    } catch (err) {
      errorMsg = err && err.message ? err.message : String(err);
      pushTick();
    }
  }

  if (Bridge && typeof Bridge.onCommand === "function") {
    Bridge.onCommand(function (cmd) {
      if (!cmd || !cmd.action) return;
      var v = findVideo();
      switch (cmd.action) {
        case "load":
          loadMedia(cmd.req);
          break;
        case "togglePlay":
          if (v) {
            if (v.paused) {
              v.muted = false;
              v.play().catch(function () {});
            } else {
              v.pause();
            }
          } else if (sp) {
            if (sp.play) sp.play();
          }
          pushTick();
          break;
        case "play":
          if (v) {
            v.muted = false;
            v.play().catch(function () {});
          }
          pushTick();
          break;
        case "pause":
          if (v) v.pause();
          else if (sp && typeof sp.pause === "function") sp.pause();
          pushTick();
          break;
        case "seek":
          if (typeof cmd.time === "number" && Number.isFinite(cmd.time)) {
            var target = Math.max(0, cmd.time);
            if (sp && typeof sp.seek === "function") {
              try { sp.seek(target); } catch (e) {}
            }
            if (v && Number.isFinite(v.duration)) {
              v.currentTime = Math.min(v.duration, target);
            }
          }
          pushTick();
          break;
        case "seekDelta":
          if (typeof cmd.delta === "number" && Number.isFinite(cmd.delta)) {
            var base = v && Number.isFinite(v.currentTime) ? v.currentTime : (sp && typeof sp.playtime === "number" ? sp.playtime : 0);
            var maxDur = v && Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 86400;
            var nextT = Math.max(0, Math.min(maxDur, base + cmd.delta));
            if (sp && typeof sp.seek === "function") {
              try { sp.seek(nextT); } catch (e) {}
            }
            if (v) v.currentTime = nextT;
          }
          pushTick();
          break;
        case "setRate":
          if (typeof cmd.rate === "number" && Number.isFinite(cmd.rate) && cmd.rate > 0) {
            if (sp && typeof sp.setPlaybackRate === "function") {
              try { sp.setPlaybackRate(cmd.rate); } catch (e) {}
            }
            if (v) v.playbackRate = cmd.rate;
          }
          pushTick();
          break;
        case "setQuality":
          if (typeof cmd.quality === "string" && cmd.quality) {
            activeReq = Object.assign({}, activeReq, { quality: cmd.quality });
            if (sp && typeof sp.setLevel === "function") {
              try { Promise.resolve(sp.setLevel(cmd.quality)).catch(function () {}); } catch (e) {}
            }
          }
          pushTick();
          break;
        case "stop":
          try {
            if (v) v.pause();
            if (sp && typeof sp.pause === "function") sp.pause();
            if (sp && typeof sp.destroy === "function") sp.destroy();
          } catch (e) {}
          sp = null;
          lastVidEl = null;
          break;
      }
    });
  }

  setInterval(pushTick, 250);
  loadMedia(initialReq);
})();
</script>
</body>
</html>`;
  },
  buildAuthHtml(scripts) {
    const s = { ...DEFAULT_QQ_SCRIPTS, ...scripts };
    return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>\u817E\u8BAF\u89C6\u9891 VIP \u8D26\u53F7\u6388\u6743 \xB7 CoraOS</title>
<style>
  html, body {
    margin: 0;
    padding: 0;
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    background: radial-gradient(circle at 20% 15%, rgba(255, 138, 31, 0.16), transparent 46%),
      radial-gradient(circle at 80% 85%, rgba(30, 111, 255, 0.18), transparent 48%),
      #06070a;
    color: #f5f7fa;
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "PingFang SC", sans-serif;
  }
  .cora-auth-header {
    position: fixed;
    top: 24px;
    left: 40px;
    right: 40px;
    z-index: 2147483647;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 22px;
    border-radius: 18px;
    background: rgba(18, 22, 32, 0.86);
    border: 1px solid rgba(255, 255, 255, 0.14);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
  }
  .cora-auth-title {
    font-size: 18px;
    font-weight: 600;
  }
  .cora-auth-sub {
    font-size: 13px;
    color: rgba(245, 247, 250, 0.7);
    margin-top: 2px;
  }
  .cora-auth-close {
    appearance: none;
    border: 1px solid rgba(255, 255, 255, 0.22);
    background: rgba(255, 255, 255, 0.12);
    color: #ffffff;
    font-size: 15px;
    font-weight: 600;
    padding: 10px 20px;
    border-radius: 999px;
    cursor: pointer;
  }
  .cora-auth-close:hover {
    background: #ffffff;
    color: #0b0c10;
  }
  .cora-auth-status {
    position: fixed;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    color: rgba(245, 247, 250, 0.72);
    pointer-events: none;
  }
</style>
</head>
<body>
<div class="cora-auth-header">
  <div>
    <div class="cora-auth-title">\u817E\u8BAF\u89C6\u9891 VIP \u626B\u7801\u6388\u6743\u767B\u5F55</div>
    <div class="cora-auth-sub">Cookie \u4EC5\u4FDD\u5B58\u5728\u672C\u5730 CoraOS \u5B89\u5168\u4F1A\u8BDD\uFF0C\u5B8C\u6210\u540E\u81EA\u52A8\u8FD4\u56DE\u539F\u751F\u5267\u96C6\u64AD\u63A7\uFF1B\u6309\u8FD4\u56DE\u952E / Esc \u5173\u95ED</div>
  </div>
  <button id="coraCloseBtn" class="cora-auth-close">\u53D6\u6D88\u5E76\u8FD4\u56DE</button>
</div>
<div id="coraAuthHint" class="cora-auth-status">\u6B63\u5728\u547C\u51FA\u817E\u8BAF\u5B98\u65B9\u626B\u7801\u767B\u5F55\u7A97\u53E3\u2026</div>
<script src="${escapeHtmlAttr(s.loginCoreUrl)}" crossorigin="anonymous"></script>
<script>
(function () {
  var Bridge = window.coraDrmKernel;
  var closeBtn = document.getElementById("coraCloseBtn");
  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      if (Bridge) Bridge.sendAuthEvent({ type: "close" });
    });
  }
  window.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" || ev.key === "Backspace") {
      ev.preventDefault();
      if (Bridge) Bridge.sendAuthEvent({ type: "close" });
    }
  });

  var opened = false;
  var tries = 0;
  function tryOpenLogin() {
    tries += 1;
    var loginApi = window.txv && window.txv.login;
    if (!loginApi) {
      if (tries < 60) {
        setTimeout(tryOpenLogin, 150);
      } else {
        var hint = document.getElementById("coraAuthHint");
        if (hint) hint.textContent = "\u672A\u80FD\u52A0\u8F7D\u817E\u8BAF\u767B\u5F55\u7EC4\u4EF6\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u6309\u8FD4\u56DE\u952E\u91CD\u8BD5\u3002";
      }
      return;
    }
    if (opened) return;
    opened = true;
    var hintEl = document.getElementById("coraAuthHint");
    if (hintEl) hintEl.style.display = "none";

    if (typeof loginApi.isLogin === "function" && loginApi.isLogin()) {
      if (Bridge) {
        Bridge.sendAuthEvent({
          type: "logged_in",
          info: typeof loginApi.getLoginInfo === "function" ? loginApi.getLoginInfo() : null
        });
      }
      return;
    }
    if (typeof loginApi.addLoginCallback === "function") {
      loginApi.addLoginCallback(function () {
        if (Bridge) {
          Bridge.sendAuthEvent({
            type: "logged_in",
            info: typeof loginApi.getLoginInfo === "function" ? loginApi.getLoginInfo() : null
          });
        }
      });
    }
    if (typeof loginApi.addCloseLoginCallback === "function") {
      loginApi.addCloseLoginCallback(function () {
        setTimeout(function () {
          if (typeof loginApi.isLogin === "function" && loginApi.isLogin()) return;
          if (Bridge) Bridge.sendAuthEvent({ type: "close" });
        }, 250);
      });
    }
    if (typeof loginApi.openLogin === "function") {
      loginApi.openLogin({ showPhoneLoginEntry: true });
    }
  }
  tryOpenLogin();
})();
</script>
</body>
</html>`;
  }
};
var drmProvider = QQVIDEO_DRM_PROVIDER;
var drmProvider_default = drmProvider;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  drmProvider
});
