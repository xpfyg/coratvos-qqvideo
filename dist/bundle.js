const nt = globalThis.__CORA_RUNTIME__.CoraSDK, {
  Focusable: lt,
  FocusGroup: F,
  FocusScope: bi,
  useFocusable: Ii,
  useIsFocused: Ni,
  useSystem: Ze,
  useIsAppActive: Si,
  useParallax: ki,
  useDesignUnit: qi,
  spring: Ti,
  ease: Te,
  duration: _i,
  fade: wi,
  stagger: Ci,
  NativeBridge: re,
  isNativeHost: ct,
  CoraSpeech: xi,
  useSystemPrefs: dt,
  updateSystemPrefs: Ai,
  triggerScreensaverNow: Pi,
  getActiveProfile: he,
  getSystemPrefs: Ne,
  useI18n: Mi,
  t: Ui,
  translate: Li,
  getActiveLocale: zi,
  resolveSystemLocale: Di,
  localizeAppManifest: Vi,
  localizeProfileName: Fi,
  registerAppI18n: $i,
  useAppI18n: Ei,
  LOCALE_DESCRIPTORS: Ri,
  LANGUAGE_CYCLE_ORDER: ji,
  useCommercialEntitlement: Gi,
  getEntitlementSnapshot: Oi,
  validateProLicenseKey: Hi,
  generateProLicenseKey: Bi,
  hasProFeature: Wi,
  TRIAL_DAYS: Qi,
  PinPadSheet: Zi,
  useBack: pt,
  useRemoteCommand: Yi,
  useRemoteProfile: ht,
  useInputPassthrough: Ji,
  useRawKey: Ki,
  useAIContext: ut,
  useAIAction: de,
  TVScrollView: le,
  TVButton: A,
  TVTabs: oe,
  Poster: ve,
  Shelf: ue,
  PosterGrid: me,
  TVCard: ge,
  TVTextField: mt,
  TVSection: Xi,
  TVListRow: es,
  TVToggleRow: ts,
  TVCycleRow: is,
  Sheet: Le,
  ProgressBar: ss,
  TVNavigationStack: gt,
  useNavigationStack: vt,
  createAppStore: yt,
  useAppStore: Se,
  shallowEqual: as,
  TVVideoPlayer: ft,
  usePlaybackProgress: rs,
  createProgressTracker: os,
  useDrmAuth: Ye,
  acquireUnderlaySurface: ns,
  releaseUnderlaySurface: ls,
  resolveCachedImageUrl: bt,
  resolveProxiedMediaUrl: It,
  QRCodeSVG: cs,
  encodeQRMatrix: ds,
  AudioSession: ps,
  useAudioSession: hs,
  useAudioTime: us,
  AppAIRegistry: ms
} = nt, Nt = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3cdefs%3e%3clinearGradient%20id='qv-bg-grad'%20x1='0'%20y1='0'%20x2='1'%20y2='1'%3e%3cstop%20offset='0%25'%20stop-color='%230D244F'/%3e%3cstop%20offset='52%25'%20stop-color='%23081530'/%3e%3cstop%20offset='100%25'%20stop-color='%23040914'/%3e%3c/linearGradient%3e%3cradialGradient%20id='qv-glow-blue'%20cx='0.22'%20cy='0.16'%20r='0.72'%3e%3cstop%20offset='0%25'%20stop-color='%231684FC'%20stop-opacity='0.38'/%3e%3cstop%20offset='58%25'%20stop-color='%231684FC'%20stop-opacity='0.08'/%3e%3cstop%20offset='100%25'%20stop-color='%23040914'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='qv-glow-emerald'%20cx='0.26'%20cy='0.86'%20r='0.64'%3e%3cstop%20offset='0%25'%20stop-color='%2320D574'%20stop-opacity='0.24'/%3e%3cstop%20offset='65%25'%20stop-color='%2320D574'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3cradialGradient%20id='qv-glow-orange'%20cx='0.82'%20cy='0.32'%20r='0.62'%3e%3cstop%20offset='0%25'%20stop-color='%23FF8519'%20stop-opacity='0.22'/%3e%3cstop%20offset='65%25'%20stop-color='%23FF8519'%20stop-opacity='0'/%3e%3c/radialGradient%3e%3c/defs%3e%3crect%20width='800'%20height='480'%20fill='url(%23qv-bg-grad)'/%3e%3crect%20width='800'%20height='480'%20fill='url(%23qv-glow-blue)'/%3e%3crect%20width='800'%20height='480'%20fill='url(%23qv-glow-emerald)'/%3e%3crect%20width='800'%20height='480'%20fill='url(%23qv-glow-orange)'/%3e%3c/svg%3e", St = "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20800%20480'%3e%3ccircle%20cx='400'%20cy='240'%20r='190'%20fill='none'%20stroke='%23FFFFFF'%20stroke-opacity='0.11'%20stroke-width='2.5'/%3e%3ccircle%20cx='400'%20cy='240'%20r='258'%20fill='none'%20stroke='%231684FC'%20stroke-opacity='0.14'%20stroke-width='2'/%3e%3cpath%20d='M130%20338%20Q265%20276%20392%20330%20T672%20292'%20fill='none'%20stroke='%2320D574'%20stroke-opacity='0.18'%20stroke-width='4'%20stroke-linecap='round'/%3e%3ccircle%20cx='634'%20cy='136'%20r='20'%20fill='%23FF8519'%20fill-opacity='0.24'/%3e%3ccircle%20cx='168'%20cy='148'%20r='14'%20fill='%23FFFFFF'%20fill-opacity='0.14'/%3e%3c/svg%3e", kt = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA4MDAgNDgwIj4KICA8ZGVmcz4KICAgIDxmaWx0ZXIgaWQ9InF2LXNoYWRvdyIgeD0iLTMwJSIgeT0iLTMwJSIgd2lkdGg9IjE2MCUiIGhlaWdodD0iMTYwJSI+CiAgICAgIDxmZURyb3BTaGFkb3cgZHg9IjAiIGR5PSIxMCIgc3RkRGV2aWF0aW9uPSIxNCIgZmxvb2QtY29sb3I9IiMwMzA4MTYiIGZsb29kLW9wYWNpdHk9IjAuNTQiLz4KICAgIDwvZmlsdGVyPgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJxdi1ibHVlIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiMzQkE0RkYiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjMTY4NEZDIi8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogICAgPGxpbmVhckdyYWRpZW50IGlkPSJxdi1ncmVlbiIgeDE9IjAiIHkxPSIwIiB4Mj0iMSIgeTI9IjEiPgogICAgICA8c3RvcCBvZmZzZXQ9IjAlIiBzdG9wLWNvbG9yPSIjNDVFRTkyIi8+CiAgICAgIDxzdG9wIG9mZnNldD0iMTAwJSIgc3RvcC1jb2xvcj0iIzIwRDU3NCIvPgogICAgPC9saW5lYXJHcmFkaWVudD4KICAgIDxsaW5lYXJHcmFkaWVudCBpZD0icXYtb3JhbmdlIiB4MT0iMCIgeTE9IjAiIHgyPSIxIiB5Mj0iMSI+CiAgICAgIDxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNGRkE5NDAiLz4KICAgICAgPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjRkY4NTE5Ii8+CiAgICA8L2xpbmVhckdyYWRpZW50PgogIDwvZGVmcz4KICA8ZyBmaWx0ZXI9InVybCgjcXYtc2hhZG93KSI+CiAgICA8IS0tIOiFvuiur+inhumikeS4ieiJsuS6pOWPoOaSreaUvuajsemVnCAtLT4KICAgIDxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDMyNCwgOTIpIj4KICAgICAgPHBhdGggZD0iTTI0IDIyYzAtMTQgMTUtMjIgMjctMTVsOTYgNTVjMTIgNyAxMiAyNCAwIDMxbC05NiA1NWMtMTIgNy0yNy0xLTI3LTE1eiIgZmlsbD0idXJsKCNxdi1ibHVlKSIgb3BhY2l0eT0iMC45NSIvPgogICAgICA8cGF0aCBkPSJNMTIgNThjMC0xNCAxNS0yMiAyNy0xNWw5NiA1NWMxMiA3IDEyIDI0IDAgMzFsLTk2IDU1Yy0xMiA3LTI3LTEtMjctMTV6IiBmaWxsPSJ1cmwoI3F2LWdyZWVuKSIgb3BhY2l0eT0iMC45Ii8+CiAgICAgIDxwYXRoIGQ9Ik0zOCA0NGMwLTEzIDE0LTIxIDI1LTE0bDkwIDUyYzExIDYgMTEgMjIgMCAyOWwtOTAgNTJjLTExIDYtMjUtMi0yNS0xNXoiIGZpbGw9InVybCgjcXYtb3JhbmdlKSIgb3BhY2l0eT0iMC45MiIvPgogICAgICA8cGF0aCBkPSJNNTIgNjBjMC04IDktMTMgMTYtOWw1MiAzMGM3IDQgNyAxNCAwIDE4bC01MiAzMGMtNyA0LTE2LTEtMTYtOXoiIGZpbGw9IiNGRkZGRkYiLz4KICAgIDwvZz4KICAgIDx0ZXh0IHg9IjQwMCIgeT0iMzQ2IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0iUGluZ0ZhbmcgU0MsIEhpcmFnaW5vIFNhbnMgR0IsIC1hcHBsZS1zeXN0ZW0sIHNhbnMtc2VyaWYiIGZvbnQtd2VpZ2h0PSI4MDAiIGZvbnQtc2l6ZT0iNzgiIGxldHRlci1zcGFjaW5nPSI4IiBmaWxsPSIjRkZGRkZGIj7ohb7orq/op4bpopE8L3RleHQ+CiAgPC9nPgo8L3N2Zz4K", ce = {
  "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
  Origin: "https://v.qq.com",
  Referer: "https://v.qq.com/",
  "Content-Type": "application/json"
}, _e = "coraos.qqvideo.api.v1", Ge = 900 * 1e3, qt = 50, ne = [
  { key: "choice", label: "精选", channelId: "100101", subtitle: "极光热播与今日重磅推荐" },
  { key: "tv", label: "电视剧", channelId: "100113", subtitle: "同步热播大剧与高分口碑剧" },
  { key: "movie", label: "电影", channelId: "100173", subtitle: "院线大片与高分佳作" },
  { key: "variety", label: "综艺", channelId: "100109", subtitle: "王牌真人秀与爆笑下饭综" },
  { key: "anime", label: "动漫", channelId: "100119", subtitle: "国漫巅峰与热血新番连载" },
  { key: "doco", label: "纪录片", channelId: "100105", subtitle: "人间百味与探索宇宙自然" },
  { key: "child", label: "少儿", channelId: "100150", subtitle: "精选动画与益智成长陪伴" },
  { key: "mine", label: "我的片单", channelId: "mine", subtitle: "在追剧集、观看历史与会员管理" }
], Tt = {
  choice: ["全部"],
  tv: ["全部", "古装", "悬疑", "都市", "爱情", "喜剧", "科幻", "年代", "家庭"],
  movie: ["全部", "动作", "喜剧", "科幻", "悬疑", "犯罪", "爱情", "动画", "独播"],
  variety: ["全部", "真人秀", "喜剧", "音乐", "推理", "美食", "旅行"],
  anime: ["全部", "玄幻", "热血", "搞笑", "古风", "科幻", "3D"],
  doco: ["全部", "美食", "自然", "历史", "人文", "科技"],
  child: ["全部", "益智", "冒险", "儿歌", "早教", "动画电影"],
  mine: ["全部"]
}, _t = [
  "九重紫",
  "庆余年",
  "繁花",
  "三体",
  "斗罗大陆",
  "与凤行",
  "永夜星河",
  "喜人奇妙夜"
], we = /* @__PURE__ */ new Map();
function ze(e) {
  const t = we.get(e);
  if (t && Date.now() - t.ts < Ge)
    return t.data;
  try {
    const s = localStorage.getItem(_e);
    if (!s) return null;
    const r = JSON.parse(s)[e];
    if (r && Date.now() - r.ts < Ge)
      return we.set(e, r), r.data;
  } catch {
  }
  return null;
}
function De(e, t) {
  const s = { ts: Date.now(), data: t };
  we.set(e, s);
  try {
    const o = localStorage.getItem(_e), r = o ? JSON.parse(o) : {};
    r[e] = s;
    const c = Object.entries(r).sort((a, h) => h[1].ts - a[1].ts).slice(0, qt);
    localStorage.setItem(_e, JSON.stringify(Object.fromEntries(c)));
  } catch {
  }
}
function O(e) {
  return e ? e.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() : "";
}
function wt(e) {
  if (!e) return "";
  let t = e.trim();
  return t ? (t.startsWith("//") ? t = `https:${t}` : t.startsWith("http://") && (t = t.replace(/^http:\/\//, "https://")), t) : "";
}
function ae(e) {
  const t = wt(e);
  return t ? bt(t) : "";
}
function ye(e) {
  const t = [];
  if (typeof e == "string") {
    const s = e.trim();
    s && t.push(s);
  } else if (Array.isArray(e))
    for (const s of e)
      t.push(...ye(s));
  return t;
}
function Ve(e) {
  var t, s, o, r;
  if (typeof e != "string" || !e.trim().startsWith("{")) return {};
  try {
    const c = JSON.parse(e), a = ((s = (t = c.tag_2) == null ? void 0 : t.text) == null ? void 0 : s.trim()) || void 0, h = ((r = (o = c.tag_4) == null ? void 0 : o.text) == null ? void 0 : r.trim()) || void 0;
    return { badge: a, episodeText: h };
  } catch {
    return {};
  }
}
function fe(e) {
  return typeof e == "string" && /^[a-z0-9]{10,20}$/i.test(e.trim());
}
function ke(e) {
  const t = typeof e.cid == "string" ? e.cid.trim() : "";
  if (!fe(t)) return null;
  const s = O(
    String(e.mz_title || e.title_pc || e.title || e.cover_title || e.second_title || "")
  );
  if (!s) return null;
  const o = O(
    String(e.stitle_pc || e.rec_subtitle || e.second_title || e.material_video_subtitle || e.sub_title || "")
  ), r = String(
    e.new_pic_vt || e.pic_276x386 || e.vertical_pic || e.pic_vt || e.poster_url || ""
  ), c = String(
    e.pic_1920x800 || e.pic_1280x720 || e.pic_1080x607 || e.pic_750x422 || e.new_pic_hz || e.cut_pic_latest_hz || e.vid_pic_latest_hz || e.cut_image_url || e.vid_image_url || ""
  ), a = ae(r || c), h = ae(c || r);
  if (!a && !h) return null;
  const d = Ve(e.uni_imgtag), m = typeof e.topic_label == "string" ? e.topic_label.split("|").map((f) => f.trim()).filter(Boolean) : [];
  return {
    cid: t,
    vid: typeof e.vid == "string" && e.vid.trim() ? e.vid.trim() : typeof e.window_vid == "string" ? e.window_vid.trim() : void 0,
    title: s,
    subtitle: o || m.slice(0, 3).join(" · "),
    posterUrl: a,
    backdropUrl: h,
    badge: d.badge,
    episodeText: d.episodeText || (typeof e.episode_updated == "string" ? e.episode_updated.trim() : void 0),
    year: typeof e.year == "string" ? e.year.trim() : void 0,
    area: typeof e.area_name == "string" ? e.area_name.trim() : typeof e.gen_area_name == "string" ? e.gen_area_name.trim() : void 0,
    typeName: typeof e.vid_type_name == "string" ? e.vid_type_name.trim() : void 0,
    tags: m
  };
}
function Oe(e) {
  const t = [], s = [], o = /* @__PURE__ */ new Set(), r = [], c = /* @__PURE__ */ new Set();
  for (let a = 0; a < e.length; a += 1) {
    const h = e[a];
    if (!h || typeof h != "object") continue;
    const d = String(h.type || "");
    if (d === "pc_card_ad" || d === "pc_hot_filter") continue;
    const f = (h.children_list || {}).list || {}, y = Array.isArray(f.cards) ? f.cards : [];
    if (d === "pc_carousel") {
      for (const v of y) {
        const k = v == null ? void 0 : v.params;
        if (!k) continue;
        const u = ke(k);
        u && !o.has(u.cid) && (o.add(u.cid), t.push(u));
      }
      continue;
    }
    if (d === "pc_shelves") {
      const v = h.params || {}, k = O(
        String(v.columnTitle || v.module_title || v.title || v.defaultTabName || "重磅热播")
      ), u = [], q = /* @__PURE__ */ new Set();
      let C = 0;
      for (const M of y) {
        const T = M == null ? void 0 : M.params;
        if (!T) continue;
        const _ = ke(T);
        !_ || q.has(_.cid) || (q.add(_.cid), (T.new_pic_vt || T.pic_276x386 || T.vertical_pic) && (C += 1), u.push(_));
      }
      u.length > 0 && s.push({
        id: String(h.id || `shelf-${a}`),
        title: k || "热门精选",
        aspect: C >= Math.ceil(u.length / 2) ? "poster" : "landscape",
        items: u
      });
      continue;
    }
    if (d === "pc_video")
      for (const v of y) {
        const k = v == null ? void 0 : v.params;
        if (!k) continue;
        const u = ke(k);
        u && !c.has(u.cid) && (c.add(u.cid), r.push(u));
      }
  }
  return r.length > 0 && s.push({
    id: "picked-feed",
    title: "猜你在追 · 精彩看点",
    aspect: "landscape",
    items: r
  }), { heroes: t.slice(0, 6), shelves: s };
}
function Ct(e, t) {
  const s = new Set(e.heroes.map((a) => a.cid)), o = [...e.heroes, ...t.heroes.filter((a) => !s.has(a.cid))].slice(0, 6), r = [...e.shelves], c = new Map(r.map((a) => [a.title, a]));
  for (const a of t.shelves) {
    const h = c.get(a.title);
    if (h) {
      const d = new Set(h.items.map((m) => m.cid));
      h.items.push(...a.items.filter((m) => !d.has(m.cid)));
    } else {
      const d = { ...a, items: [...a.items] };
      r.push(d), c.set(d.title, d);
    }
  }
  return { heroes: o, shelves: r };
}
async function Fe(e, t = !1) {
  const s = ne.find((c) => c.key === e) || ne[0];
  if (s.channelId === "mine")
    return { heroes: [], shelves: [] };
  const o = `feed:${s.channelId}`;
  if (!t) {
    const c = ze(o);
    if (c) return c;
  }
  const r = async (c) => {
    const a = await re.proxyFetch({
      url: "https://pbaccess.video.qq.com/trpc.vector_layout.page_view.PageService/getPage?video_appid=3000010",
      method: "POST",
      headers: ce,
      body: JSON.stringify({
        page_context: c,
        page_params: {
          channel_id: s.channelId,
          page_type: "channel",
          page_id: s.channelId
        },
        page_bypass_params: {
          params: {
            caller_id: "3000010",
            channel_id: s.channelId,
            data_mode: "default",
            page_id: s.channelId,
            page_type: "channel",
            platform_id: "2",
            user_mode: "default"
          },
          scene: "channel",
          abtest_bypass_id: "0000000000000000"
        }
      })
    });
    return !a.ok || !a.body ? null : JSON.parse(a.body).data || null;
  };
  try {
    const c = await r(null);
    let a = Oe(Array.isArray(c == null ? void 0 : c.CardList) ? c.CardList : []);
    if (c != null && c.has_next_page && c.page_context && a.shelves.length < 4) {
      const h = await r(c.page_context);
      h != null && h.CardList && (a = Ct(a, Oe(h.CardList)));
    }
    return (a.heroes.length > 0 || a.shelves.length > 0) && De(o, a), a;
  } catch {
    return { heroes: [], shelves: [] };
  }
}
function xt(e) {
  const t = [], s = /* @__PURE__ */ new Set();
  for (const o of e) {
    const r = o;
    if (!r) continue;
    const c = r.doc || {}, a = r.videoInfo || {};
    if (!a.title) continue;
    let h = typeof c.id == "string" ? c.id.trim() : "";
    if (!fe(h)) {
      const b = (typeof a.playLongUrl == "string" ? a.playLongUrl : "").match(/\/cover\/([a-z0-9]{10,20})/i);
      b && (h = b[1]);
    }
    if (!fe(h) || s.has(h)) continue;
    const d = O(String(a.title || ""));
    if (!d) continue;
    const m = ae(typeof a.imgUrl == "string" ? a.imgUrl : ""), f = ae(typeof a.playCover == "string" && a.playCover ? a.playCover : typeof a.imgUrl == "string" ? a.imgUrl : "");
    if (!m && !f) continue;
    s.add(h);
    let y;
    const k = (Array.isArray(a.episodeSites) ? a.episodeSites : [])[0], q = (Array.isArray(k == null ? void 0 : k.episodeInfoList) ? k.episodeInfoList : [])[0];
    typeof (q == null ? void 0 : q.id) == "string" && q.id.trim() && (y = q.id.trim());
    let C;
    typeof a.imgTag == "string" && a.imgTag.trim().startsWith("{") && (C = Ve(a.imgTag).badge);
    const M = ye(a.actors).slice(0, 4), T = O(typeof a.subTitle == "string" ? a.subTitle : "") || [a.typeName, a.year, M.slice(0, 2).join(" / ")].filter(Boolean).join(" · ");
    t.push({
      cid: h,
      vid: y,
      title: d,
      subtitle: T,
      posterUrl: m || f,
      backdropUrl: f || m,
      badge: C,
      episodeText: O(typeof a.episodeUpdated == "string" ? a.episodeUpdated : "") || void 0,
      year: a.year ? String(a.year).trim() : void 0,
      area: typeof a.area == "string" ? a.area.trim() : void 0,
      typeName: typeof a.typeName == "string" ? a.typeName.trim() : void 0,
      tags: [typeof a.typeName == "string" ? a.typeName.trim() : "", ...M].filter(Boolean),
      synopsis: O(typeof a.descrip == "string" ? a.descrip : "")
    });
  }
  return t;
}
async function te(e, t = 0) {
  var c, a;
  const s = e.trim();
  if (!s) return [];
  const o = `search:${s}:${t}`, r = ze(o);
  if (r) return r;
  try {
    const h = await re.proxyFetch({
      url: "https://pbaccess.video.qq.com/trpc.videosearch.mobile_search.MultiTerminalSearch/MbSearch?vplatform=2",
      method: "POST",
      headers: ce,
      body: JSON.stringify({
        version: "24072901",
        clientType: 1,
        filterValue: "",
        uuid: "00000000-0000-0000-0000-000000000000",
        retry: 0,
        query: s,
        pagenum: t,
        pagesize: 24,
        queryFrom: 0,
        searchDatakey: "",
        transInfo: "",
        isneedQc: !0,
        preQid: "",
        adClientInfo: "",
        extraInfo: { isNewMarkLabel: "1", multi_terminal_pc: "1" }
      })
    });
    if (!h.ok || !h.body) return [];
    const d = JSON.parse(h.body), m = xt(((a = (c = d.data) == null ? void 0 : c.normalList) == null ? void 0 : a.itemList) || []);
    return m.length > 0 && De(o, m), m;
  } catch {
    return [];
  }
}
async function At(e, t, s) {
  const o = ne.find((m) => m.key === e), r = [], c = /* @__PURE__ */ new Set(), a = (m) => {
    for (const f of m)
      c.has(f.cid) || (c.add(f.cid), r.push(f));
  };
  if (s) {
    const m = [...s.heroes, ...s.shelves.flatMap((f) => f.items)];
    a(
      m.filter(
        (f) => f.tags.some((y) => y.includes(t)) || f.subtitle.includes(t) || f.badge && f.badge.includes(t)
      )
    );
  }
  const h = t === "独播" ? `${(o == null ? void 0 : o.label) || ""} 热播` : `${t} ${o && o.key !== "choice" ? o.label : ""}`.trim(), d = await te(h, 0);
  return a(d), r;
}
function Pt(e) {
  var h;
  const t = [], s = [], o = [];
  let r = 0, c = "";
  const a = Array.isArray(e == null ? void 0 : e.module_list_datas) ? e.module_list_datas : [];
  for (const d of a) {
    const m = Array.isArray(d == null ? void 0 : d.module_datas) ? d.module_datas : [];
    for (const f of m) {
      const y = f.module_params || {};
      if (y.free_vid_count && (r = Number(y.free_vid_count) || 0), typeof y.sub_title == "string" && y.sub_title.trim() && (c = y.sub_title.trim()), typeof y.tabs == "string" && y.tabs.trim().startsWith("["))
        try {
          const k = JSON.parse(y.tabs);
          for (const u of k)
            o.push({
              label: `${u.begin_text || u.begin || 1}-${u.end_text || u.end || 30}`,
              begin: Number(u.begin || 1),
              end: Number(u.end || 30),
              pageContext: String(u.page_context || ""),
              selected: !!u.selected
            });
        } catch {
        }
      const v = ((h = f.item_data_lists) == null ? void 0 : h.item_datas) || [];
      for (const k of v) {
        const u = k.item_params || {}, q = String(u.vid || k.item_id || "").trim();
        if (!q) continue;
        const C = String(u.is_trailer || "0") === "1", M = Ve(u.uni_imgtag), T = {
          vid: q,
          cid: String(u.cid || "").trim(),
          title: O(String(u.c_title_output || u.title || q)),
          playTitle: O(String(u.play_title || u.union_title || u.title || q)),
          subtitle: O(String(u.video_subtitle || u.seo_desc || "")),
          durationSec: Number(u.duration || 0) || 0,
          imageUrl: ae(String(u.image_url || "")),
          isTrailer: C,
          badge: M.badge
        };
        C ? s.push(T) : t.push(T);
      }
    }
  }
  return { episodes: t, trailers: s, tabs: o, freeCount: r, updateText: c };
}
async function Je(e, t = "") {
  try {
    const s = await re.proxyFetch({
      url: "https://pbaccess.video.qq.com/trpc.universal_backend_service.page_server_rpc.PageServer/GetPageData?video_appid=3000010&vplatform=2&vversion_name=8.2.96",
      method: "POST",
      headers: ce,
      body: JSON.stringify({
        page_params: {
          req_from: "web_vsite",
          page_id: "vsite_episode_list",
          page_type: "detail_operation",
          id_type: "1",
          page_size: "30",
          cid: e,
          vid: "",
          lid: "",
          page_num: "",
          page_context: t,
          detail_page_type: "1"
        },
        has_cache: 1
      })
    });
    if (!s.ok || !s.body)
      return { episodes: [], trailers: [], tabs: [], freeCount: 0, updateText: "" };
    const o = JSON.parse(s.body);
    return Pt(o.data);
  } catch {
    return { episodes: [], trailers: [], tabs: [], freeCount: 0, updateText: "" };
  }
}
function Mt(e) {
  switch (e) {
    case 1:
      return "电影";
    case 2:
      return "电视剧";
    case 3:
      return "动漫";
    case 4:
      return "体育";
    case 9:
      return "纪录片";
    case 10:
      return "综艺";
    case 106:
      return "少儿";
    default:
      return "影视";
  }
}
async function ie(e, t) {
  const s = e.trim();
  if (!fe(s)) return null;
  const o = `detail:${s}`, r = ze(o);
  if (r)
    return {
      ...r,
      posterUrl: r.posterUrl || (t == null ? void 0 : t.posterUrl) || r.backdropUrl,
      backdropUrl: r.backdropUrl || (t == null ? void 0 : t.backdropUrl) || r.posterUrl
    };
  const [c, a] = await Promise.all([
    re.proxyFetch({
      url: `https://node.video.qq.com/x/api/float_vinfo2?cid=${encodeURIComponent(s)}`,
      method: "GET",
      headers: {
        "User-Agent": ce["User-Agent"],
        Referer: "https://v.qq.com/"
      }
    }).catch(() => ({ ok: !1, status: 0, body: "" })),
    Je(s, "")
  ]);
  let h = {};
  if (c.ok && c.body)
    try {
      h = JSON.parse(c.body);
    } catch {
    }
  const d = h.c || {}, m = O(String(d.title || (t == null ? void 0 : t.title) || "")) || s, f = O(String(d.description || (t == null ? void 0 : t.synopsis) || "")), y = d.year ? String(d.year) : (t == null ? void 0 : t.year) || "", v = (t == null ? void 0 : t.typeName) || (typeof d.type == "number" ? Mt(d.type) : "影视"), k = Array.from(new Set(ye(h.typ))), u = Array.from(new Set(ye(h.nam))).slice(0, 12), q = O(String(h.rec || (t == null ? void 0 : t.subtitle) || "")), C = ae(String(d.pic || (t == null ? void 0 : t.backdropUrl) || (t == null ? void 0 : t.posterUrl) || "")), M = (t == null ? void 0 : t.posterUrl) || ae(`https://vcover-vt-pic.puui.qpic.cn/vcover_vt_pic/0/${s}/0`) || C, T = Array.isArray(d.video_ids) ? d.video_ids.map(String) : [], _ = Array.isArray(d.clips_ids) ? d.clips_ids.map(String) : [];
  let b = a.episodes;
  b.length === 0 && T.length > 0 ? b = T.slice(0, 30).map((L, z) => ({
    vid: L,
    cid: s,
    title: String(z + 1),
    playTitle: T.length === 1 ? m : `${m} 第${z + 1}集`,
    subtitle: "",
    durationSec: 0,
    imageUrl: C,
    isTrailer: !1
  })) : b.length === 0 && typeof d.vid == "string" && d.vid.trim() && (b = [
    {
      vid: d.vid.trim(),
      cid: s,
      title: "正片",
      playTitle: m,
      subtitle: q,
      durationSec: 0,
      imageUrl: C,
      isTrailer: !1
    }
  ]);
  let D = a.trailers;
  D.length === 0 && _.length > 0 && (D = _.slice(0, 8).map((L, z) => ({
    vid: L,
    cid: s,
    title: `花絮 ${z + 1}`,
    playTitle: `${m} 精彩预告与花絮 ${z + 1}`,
    subtitle: "官方预览与片花",
    durationSec: 0,
    imageUrl: C,
    isTrailer: !0,
    badge: "片花"
  })));
  const G = [k[0], u[0]].filter(Boolean).join(" ") || m, V = (G ? await te(G, 0) : []).filter((L) => L.cid !== s).slice(0, 10), I = {
    cid: s,
    title: m,
    subtitle: q,
    year: y,
    typeName: v,
    updateText: a.updateText || (t == null ? void 0 : t.episodeText) || (b.length > 1 ? `更新至 ${b.length} 集` : "正片"),
    freeCount: a.freeCount,
    synopsis: f || "暂无详细介绍。",
    posterUrl: M,
    backdropUrl: C,
    genres: k,
    actors: u,
    episodes: b,
    trailers: D,
    episodeTabs: a.tabs,
    clipVids: _,
    related: V
  };
  return De(o, I), I;
}
const Ut = {
  sd: "流畅",
  hd: "高清",
  shd: "超清",
  fhd: "蓝光 1080P"
};
function Lt(e, t = "shd") {
  var o, r, c, a, h, d;
  let s = e.trim();
  s.startsWith("QZOutputJson=") && (s = s.slice(13)), s.endsWith(";") && (s = s.slice(0, -1));
  try {
    const m = JSON.parse(s), f = (((o = m.fl) == null ? void 0 : o.fi) || []).filter((b) => b.name === "sd" || b.name === "hd" || b.name === "shd" || b.name === "fhd").map((b) => ({
      id: String(b.id || b.name || ""),
      name: b.name,
      label: Ut[b.name] || b.sname || b.name,
      resolution: b.resolution || ""
    })), y = (c = (r = m.vl) == null ? void 0 : r.vi) == null ? void 0 : c[0], v = Number((y == null ? void 0 : y.td) || 0) || 0, k = String((y == null ? void 0 : y.ti) || ""), u = Number((y == null ? void 0 : y.drm) || 0), q = Number((y == null ? void 0 : y.st) || 0), C = String((y == null ? void 0 : y.fn) || ""), M = String((y == null ? void 0 : y.fvkey) || ""), T = String(((d = (h = (a = y == null ? void 0 : y.ul) == null ? void 0 : a.ui) == null ? void 0 : h[0]) == null ? void 0 : d.url) || "");
    if (m.em && m.em !== 0)
      return {
        ok: !0,
        state: "vip_only",
        url: "",
        durationSec: v,
        title: k,
        qualities: f,
        currentDefn: t,
        message: m.msg || "该内容需通过腾讯视频 VIP 院线鉴权播放"
      };
    if (u !== 0 || !T || !C || !M)
      return {
        ok: !0,
        state: "vip_only",
        url: "",
        durationSec: v,
        title: k,
        qualities: f,
        currentDefn: t,
        message: u !== 0 ? "该画质或剧集受 DRM 版权保护，请一键切换腾讯 VIP 院线观看" : "当前剧集需 VIP 会员院线播放"
      };
    const _ = `${T}${C}?vkey=${M}`;
    return {
      ok: !0,
      state: q === 8 ? "preview" : "full",
      url: It(_),
      durationSec: v,
      title: k,
      qualities: f,
      currentDefn: t,
      message: q === 8 ? "当前为免费试看片段，完整正片请切至 VIP 院线" : void 0
    };
  } catch {
    return {
      ok: !1,
      state: "vip_only",
      url: "",
      durationSec: 0,
      title: "",
      qualities: [],
      currentDefn: t,
      message: "视频流信息解析失败，可切换 VIP 院线播放"
    };
  }
}
async function zt(e, t = "shd") {
  const s = e.trim();
  if (!s)
    return {
      ok: !1,
      state: "vip_only",
      url: "",
      durationSec: 0,
      title: "",
      qualities: [],
      currentDefn: t,
      message: "缺少剧集 VID"
    };
  try {
    const o = await re.proxyFetch({
      url: `https://vv.video.qq.com/getinfo?vids=${encodeURIComponent(s)}&platform=101001&charge=0&otype=json&defn=${encodeURIComponent(t)}`,
      method: "GET",
      headers: {
        "User-Agent": ce["User-Agent"],
        Referer: "https://v.qq.com/"
      }
    });
    return !o.ok || !o.body ? {
      ok: !1,
      state: "vip_only",
      url: "",
      durationSec: 0,
      title: "",
      qualities: [],
      currentDefn: t,
      message: "无法连接腾讯视频流媒体节点"
    } : Lt(o.body, t);
  } catch {
    return {
      ok: !1,
      state: "vip_only",
      url: "",
      durationSec: 0,
      title: "",
      qualities: [],
      currentDefn: t,
      message: "流媒体解析请求超时"
    };
  }
}
const R = yt("qqvideo", {
  watchlists: {},
  history: {},
  searchHistory: [],
  preferredDefn: "fhd"
});
function Ce(e) {
  return R.get().watchlists[e] || [];
}
function He(e, t) {
  return Ce(e).some((s) => s.cid === t);
}
function Ke(e, t) {
  const s = R.get(), o = s.watchlists[e] || [], r = o.some((a) => a.cid === t.cid), c = r ? o.filter((a) => a.cid !== t.cid) : [
    {
      cid: t.cid,
      title: t.title,
      subtitle: t.subtitle,
      posterUrl: t.posterUrl,
      backdropUrl: t.backdropUrl,
      badge: t.badge,
      episodeText: t.episodeText,
      typeName: t.typeName,
      addedAt: Date.now()
    },
    ...o
  ].slice(0, 80);
  return R.set({
    ...s,
    watchlists: {
      ...s.watchlists,
      [e]: c
    }
  }), !r;
}
function be(e) {
  return R.get().history[e] || [];
}
function Be(e, t) {
  return be(e).find((s) => s.cid === t) || null;
}
function Dt(e, t) {
  if (!t.cid || !t.vid) return;
  const s = R.get(), o = s.history[e] || [], r = [
    { ...t, updatedAt: Date.now() },
    ...o.filter((c) => c.cid !== t.cid)
  ].slice(0, 60);
  R.set({
    ...s,
    history: {
      ...s.history,
      [e]: r
    }
  });
}
function Vt(e) {
  const t = R.get();
  R.set({
    ...t,
    history: {
      ...t.history,
      [e]: []
    }
  });
}
function Ft(e) {
  const t = R.get();
  R.set({ ...t, preferredDefn: e });
}
function xe() {
  return R.get().searchHistory || [];
}
function $t(e) {
  const t = e.trim();
  if (!t) return xe();
  const s = R.get(), o = s.searchHistory || [], r = [t, ...o.filter((c) => c !== t)].slice(0, 10);
  return R.set({ ...s, searchHistory: r }), r;
}
const gs = {
  id: "qqvideo",
  tier: "external",
  category: "流媒体",
  kind: "react",
  name: "腾讯视频",
  description: "极光视界，剧集选集、花絮预告与第一方 DRM 原生底层解码播放，全程不跳转网页。",
  tint: "#1684FC",
  icon: {
    layers: [
      { src: Nt, depth: 0 },
      { src: St, depth: 0.45 },
      { src: kt, depth: 1 }
    ]
  },
  topShelf: () => Promise.resolve().then(() => Rt).then((e) => e.provider),
  entry: () => Promise.resolve().then(() => fi),
  ai: {
    summary: "CoraOS 原生腾讯视频 TVOS 应用：支持精选、电视剧、电影、综艺、动漫、纪录片、少儿频道浏览与分类筛选，全库关键词搜索，剧集详情与分集选集，在追片单/观看历史管理，并通过第一方 DRM 底层解码画布与原生扫码授权实现无网页跳转播放。",
    getState() {
      const e = he(Ne()), t = Ce(e.id), s = be(e.id);
      return {
        profile: e.name,
        watchlistCount: t.length,
        historyCount: s.length,
        recentTitle: s[0] ? `${s[0].title} (${s[0].episodeTitle})` : void 0
      };
    },
    tools: [
      {
        name: "get_browse_state",
        description: "获取腾讯视频推荐热播片单、当前在追片单与最近观看历史",
        async handler() {
          const e = he(Ne()), t = await Fe("choice", !1);
          return {
            ok: !0,
            profile: e.name,
            heroes: t.heroes.slice(0, 6).map((s) => ({
              cid: s.cid,
              title: s.title,
              badge: s.badge,
              episodeText: s.episodeText
            })),
            watchlist: Ce(e.id).slice(0, 8).map((s) => ({ cid: s.cid, title: s.title })),
            history: be(e.id).slice(0, 6).map((s) => ({
              cid: s.cid,
              vid: s.vid,
              title: s.title,
              episodeTitle: s.episodeTitle
            }))
          };
        }
      },
      {
        name: "switch_channel",
        description: "切换腾讯视频顶部分类频道",
        parameters: {
          channel: {
            type: "string",
            description: "目标频道：choice(精选) | tv(电视剧) | movie(电影) | variety(综艺) | anime(动漫) | doco(纪录片) | child(少儿) | mine(我的片单)",
            required: !0,
            enum: ne.map((e) => e.key)
          }
        },
        handler(e, t) {
          const s = String(e.channel || "choice");
          return t.launch({ route: "browse", params: { channel: s } }), { ok: !0, channel: s };
        }
      },
      {
        name: "search_videos",
        description: "在腾讯视频搜索剧集、电影、综艺、动漫或演员并返回结果",
        parameters: {
          query: { type: "string", description: "搜索关键词" },
          keyword: { type: "string", description: "搜索关键词（兼容参数）" }
        },
        async handler(e, t) {
          const s = String(e.query || e.keyword || "").trim();
          if (!s) return { ok: !1, error: "请提供搜索关键词" };
          const o = await te(s, 0);
          return t.launch({ route: "search", params: { query: s } }), {
            ok: !0,
            query: s,
            count: o.length,
            results: o.slice(0, 10).map((r) => ({
              cid: r.cid,
              title: r.title,
              typeName: r.typeName,
              year: r.year,
              episodeText: r.episodeText
            }))
          };
        }
      },
      {
        name: "open_cover_detail",
        description: "打开指定影片或剧集的腾讯视频原生详情与选集页面",
        parameters: {
          cid: { type: "string", description: "腾讯视频专辑 CID" },
          title: { type: "string", description: "影片名称（未提供 cid 时自动搜索首位匹配）" }
        },
        async handler(e, t) {
          let s = String(e.cid || "").trim();
          if (!s && typeof e.title == "string" && e.title.trim()) {
            const r = await te(e.title.trim(), 0);
            r[0] && (s = r[0].cid);
          }
          if (!s) return { ok: !1, error: "请提供 cid 或片名" };
          const o = await ie(s);
          return t.launch({ route: "detail", params: { cid: s } }), { ok: !0, cid: s, title: o == null ? void 0 : o.title, episodeCount: (o == null ? void 0 : o.episodes.length) || 0 };
        }
      },
      {
        name: "play_video",
        description: "播放指定腾讯视频剧集或电影（支持传入片名或 cid 与集数 vid）",
        parameters: {
          cid: { type: "string", description: "腾讯视频专辑 CID" },
          vid: { type: "string", description: "可选指定集数 VID" },
          title: { type: "string", description: "影片名称（未提供 cid 时自动检索首条结果）" }
        },
        async handler(e, t) {
          var c;
          let s = String(e.cid || "").trim();
          if (!s && typeof e.title == "string" && e.title.trim()) {
            const a = await te(e.title.trim(), 0);
            a[0] && (s = a[0].cid);
          }
          if (!s) return { ok: !1, error: "请提供 cid 或影片名" };
          const o = await ie(s), r = String(e.vid || ((c = o == null ? void 0 : o.episodes[0]) == null ? void 0 : c.vid) || "").trim();
          return t.launch({ route: "play", params: { cid: s, vid: r } }), { ok: !0, cid: s, vid: r, title: o == null ? void 0 : o.title };
        }
      },
      {
        name: "manage_watchlist",
        description: "将指定腾讯视频影片加入或移出当前用户的在追片单",
        parameters: {
          cid: { type: "string", description: "腾讯视频专辑 CID" },
          title: { type: "string", description: "影片名称（未提供 cid 时自动检索）" }
        },
        async handler(e) {
          let t = String(e.cid || "").trim();
          if (!t && typeof e.title == "string" && e.title.trim()) {
            const c = await te(e.title.trim(), 0);
            c[0] && (t = c[0].cid);
          }
          if (!t) return { ok: !1, error: "请提供 cid 或影片名" };
          const s = await ie(t);
          if (!s) return { ok: !1, error: "未找到该片信息" };
          const o = he(Ne()), r = Ke(o.id, {
            cid: s.cid,
            title: s.title,
            subtitle: s.subtitle,
            posterUrl: s.posterUrl,
            backdropUrl: s.backdropUrl,
            episodeText: s.updateText,
            typeName: s.typeName
          });
          return { ok: !0, profile: o.name, title: s.title, inWatchlist: r };
        }
      },
      {
        name: "login_vip",
        description: "呼出腾讯视频官方微信/QQ 扫码授权浮层，登录后自动原地解锁 VIP 正片",
        async handler() {
          return await re.drm.openAuth("qqvideo");
        }
      }
    ]
  }
}, Et = {
  async load() {
    try {
      const t = await Fe("choice", !1), o = (t.heroes.length > 0 ? t.heroes : t.shelves.flatMap((r) => r.items)).filter((r) => !!(r.backdropUrl || r.posterUrl));
      if (o.length > 0)
        return {
          style: "carousel",
          items: o.slice(0, 5).map((r) => ({
            id: `qq-${r.cid}`,
            title: r.title,
            badge: r.badge || "极光热播",
            meta: [r.typeName, r.episodeText, r.area].filter((c) => !!c),
            overview: r.subtitle || "点击进入腾讯视频详情选集与大屏播放舞台。",
            image: r.backdropUrl || r.posterUrl,
            actionLabel: "立即观看",
            action: { appId: "qqvideo", route: "detail", params: { cid: r.cid } }
          }))
        };
    } catch {
    }
    const e = be("default").filter((t) => !!(t.posterUrl || t.backdropUrl));
    return e.length > 0 ? {
      style: "sectioned",
      sections: [
        {
          title: "继续观看 · 腾讯视频",
          items: e.slice(0, 6).map((t) => ({
            id: `qq-hist-${t.cid}`,
            title: `${t.title} · ${t.episodeTitle}`,
            image: t.posterUrl || t.backdropUrl,
            aspect: "poster",
            action: { appId: "qqvideo", route: "play", params: { cid: t.cid, vid: t.vid } }
          }))
        }
      ]
    } : null;
  }
}, Rt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  provider: Et
}, Symbol.toStringTag, { value: "Module" })), jt = globalThis.__CORA_RUNTIME__.jsxRuntime, { Fragment: Ie, jsx: i, jsxs: g } = jt, Gt = globalThis.__CORA_RUNTIME__.React, {
  Children: vs,
  Component: ys,
  Fragment: fs,
  PureComponent: bs,
  StrictMode: Is,
  Suspense: Ns,
  cloneElement: Ss,
  createContext: ks,
  createElement: Ae,
  createRef: qs,
  forwardRef: Xe,
  isValidElement: Ts,
  lazy: _s,
  memo: ws,
  startTransition: Cs,
  useCallback: pe,
  useContext: xs,
  useDebugValue: As,
  useDeferredValue: Ps,
  useEffect: K,
  useId: Ms,
  useImperativeHandle: Us,
  useInsertionEffect: Ls,
  useLayoutEffect: zs,
  useMemo: Ot,
  useReducer: Ds,
  useRef: et,
  useState: P,
  useSyncExternalStore: Vs,
  useTransition: Fs,
  version: $s
} = Gt, Ht = globalThis.__CORA_RUNTIME__.MotionReact, { motion: Pe, AnimatePresence: We } = Ht;
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bt = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), tt = (...e) => e.filter((t, s, o) => !!t && t.trim() !== "" && o.indexOf(t) === s).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Wt = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qt = Xe(
  ({
    color: e = "currentColor",
    size: t = 24,
    strokeWidth: s = 2,
    absoluteStrokeWidth: o,
    className: r = "",
    children: c,
    iconNode: a,
    ...h
  }, d) => Ae(
    "svg",
    {
      ref: d,
      ...Wt,
      width: t,
      height: t,
      stroke: e,
      strokeWidth: o ? Number(s) * 24 / Number(t) : s,
      className: tt("lucide", r),
      ...h
    },
    [
      ...a.map(([m, f]) => Ae(m, f)),
      ...Array.isArray(c) ? c : [c]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $ = (e, t) => {
  const s = Xe(
    ({ className: o, ...r }, c) => Ae(Qt, {
      ref: c,
      iconNode: t,
      className: tt(`lucide-${Bt(e)}`, o),
      ...r
    })
  );
  return s.displayName = `${e}`, s;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Me = $("ArrowLeft", [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Zt = $("BookmarkCheck", [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z", key: "169p4p" }],
  ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $e = $("Bookmark", [
  ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yt = $("Compass", [
  [
    "path",
    {
      d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
      key: "9ktpf1"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const se = $("Crown", [
  [
    "path",
    {
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const it = $("Film", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M7 3v18", key: "bbkbws" }],
  ["path", { d: "M3 7.5h4", key: "zfgn84" }],
  ["path", { d: "M3 12h18", key: "1i2n21" }],
  ["path", { d: "M3 16.5h4", key: "1230mu" }],
  ["path", { d: "M17 3v18", key: "in4fa5" }],
  ["path", { d: "M17 7.5h4", key: "myr1c1" }],
  ["path", { d: "M17 16.5h4", key: "go4c1d" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ue = $("Flame", [
  [
    "path",
    {
      d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",
      key: "96xj49"
    }
  ]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Jt = $("ListVideo", [
  ["path", { d: "M12 12H3", key: "18klou" }],
  ["path", { d: "M16 6H3", key: "1wxfjs" }],
  ["path", { d: "M12 18H3", key: "11ftsu" }],
  ["path", { d: "m16 12 5 3-5 3v-6Z", key: "zpskkp" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qe = $("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qe = $("RefreshCw", [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const st = $("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kt = $("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xt = $("SkipForward", [
  ["polygon", { points: "5 4 15 12 5 20 5 4", key: "16p6eg" }],
  ["line", { x1: "19", x2: "19", y1: "5", y2: "19", key: "futhcm" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const at = $("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ei = $("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ee = $("Tv", [
  ["rect", { width: "20", height: "15", x: "2", y: "7", rx: "2", ry: "2", key: "10ag99" }],
  ["polyline", { points: "17 2 12 7 7 2", key: "11pgbg" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ti = $("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), ii = [
  { id: "choice", label: "精选", icon: /* @__PURE__ */ i(Ue, { size: "1em" }) },
  { id: "tv", label: "剧集", icon: /* @__PURE__ */ i(Ee, { size: "1em" }) },
  { id: "movie", label: "电影", icon: /* @__PURE__ */ i(it, { size: "1em" }) },
  { id: "variety", label: "综艺", icon: /* @__PURE__ */ i(at, { size: "1em" }) },
  { id: "explore", label: "动漫纪实", icon: /* @__PURE__ */ i(Yt, { size: "1em" }) },
  { id: "mine", label: "片单", icon: /* @__PURE__ */ i($e, { size: "1em" }) }
], si = [
  { id: "anime", label: "动漫" },
  { id: "doco", label: "纪录片" },
  { id: "child", label: "少儿" }
], ai = [
  { id: "grid", label: "海报墙" },
  { id: "shelves", label: "专题榜" }
], ri = () => /* @__PURE__ */ g("svg", { className: "qv-brand-prism", viewBox: "0 0 64 64", "aria-hidden": !0, children: [
  /* @__PURE__ */ i("path", { d: "M16 14c0-5 5-8 9-5l22 13c4 2 4 8 0 11L25 46c-4 3-9 0-9-5z", fill: "#1684FC", opacity: "0.95" }),
  /* @__PURE__ */ i("path", { d: "M10 24c0-5 5-8 9-5l22 13c4 2 4 8 0 11L19 56c-4 3-9 0-9-5z", fill: "#20D574", opacity: "0.9" }),
  /* @__PURE__ */ i("path", { d: "M22 20c0-4 5-7 9-5l20 12c4 2 4 8 0 10L31 49c-4 2-9-1-9-5z", fill: "#FF8519", opacity: "0.92" }),
  /* @__PURE__ */ i("path", { d: "M26 25c0-3 3-4 5-3l12 7c3 2 3 5 0 7l-12 7c-2 1-5 0-5-3z", fill: "#FFFFFF" })
] });
function oi(e) {
  return e === "anime" || e === "doco" || e === "child" ? "explore" : e;
}
const ni = ({
  channel: e,
  activeTag: t,
  feed: s,
  feedLoading: o,
  tagItems: r,
  tagLoading: c,
  watchlist: a,
  history: h,
  mineTab: d,
  vipAuth: m,
  onSelectChannel: f,
  onSelectTag: y,
  onSelectMineTab: v,
  onOpenVipLogin: k,
  onLogoutVip: u,
  onOpenSearch: q,
  onRefresh: C,
  onOpenDetail: M,
  onResumeHistory: T,
  onClearHistory: _
}) => {
  var ee;
  const [b, D] = P(null), [G, Z] = P("grid"), V = et(null), I = oi(e), L = Tt[e] || ["全部"];
  K(() => {
    var x;
    const l = s.heroes[0] || ((x = s.shelves[0]) == null ? void 0 : x.items[0]) || null;
    l && (!b || e === "choice") && D((j) => j || l);
  }, [e, s, b]), K(() => {
    var x;
    const l = s.heroes[0] || ((x = s.shelves[0]) == null ? void 0 : x.items[0]) || null;
    l && D(l);
  }, [e]), K(() => {
    var l;
    (l = V.current) == null || l.scrollTo({ top: 0 });
  }, [e, t, G, d]);
  const z = Ot(() => {
    const l = /* @__PURE__ */ new Set(), x = [];
    for (const j of s.heroes)
      l.has(j.cid) || (l.add(j.cid), x.push(j));
    for (const j of s.shelves)
      for (const W of j.items)
        l.has(W.cid) || (l.add(W.cid), x.push(W));
    return x;
  }, [s]), Y = t === "全部" ? z : r, X = e === "anime" || e === "doco" || e === "child", H = b || s.heroes[0] || ((ee = s.shelves[0]) == null ? void 0 : ee.items[0]) || null, w = (H == null ? void 0 : H.backdropUrl) || (H == null ? void 0 : H.posterUrl) || "", E = !!(H && !H.backdropUrl), B = (l, x, j = !1, W = "poster") => /* @__PURE__ */ i(
    ve,
    {
      autoFocus: j,
      aspect: W,
      image: W === "landscape" ? l.backdropUrl || l.posterUrl : l.posterUrl || l.backdropUrl,
      title: l.title,
      subtitle: [l.year, l.tags.slice(0, 2).join(" / ") || l.episodeText].filter(Boolean).join(" · ") || l.subtitle,
      badge: l.badge || l.episodeText,
      onFocus: () => D(l),
      onSelect: () => M(l)
    },
    `${x}-${l.cid}`
  );
  return /* @__PURE__ */ g("div", { className: "qv-root", children: [
    /* @__PURE__ */ g("div", { className: "qv-backdrop-wrap", children: [
      /* @__PURE__ */ i(We, { initial: !1, children: w && /* @__PURE__ */ i(
        Pe.img,
        {
          src: w,
          className: `qv-backdrop ${E ? "is-poster" : ""}`,
          initial: { opacity: 0, scale: 1.03 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.7, ease: Te.out },
          alt: ""
        },
        w
      ) }),
      /* @__PURE__ */ i("div", { className: "qv-ambient-glow" }),
      /* @__PURE__ */ i("div", { className: "qv-scrim" })
    ] }),
    /* @__PURE__ */ g("header", { className: "qv-header", "data-tv-scroll": "none", children: [
      /* @__PURE__ */ g("div", { className: "qv-brand", children: [
        /* @__PURE__ */ i("span", { className: "qv-brand-mark", children: /* @__PURE__ */ i(ri, {}) }),
        /* @__PURE__ */ i("span", { className: "t-headline", children: "腾讯视频" })
      ] }),
      /* @__PURE__ */ i(
        oe,
        {
          id: "qv-channel-tabs",
          items: ii,
          value: I,
          onChange: (l) => {
            f(l === "explore" ? X ? e : "anime" : l);
          }
        }
      ),
      /* @__PURE__ */ g(F, { id: "qv-top-actions", className: "qv-header-tools", children: [
        /* @__PURE__ */ i(
          A,
          {
            icon: /* @__PURE__ */ i(se, { size: "1em" }),
            className: "qv-btn-vip",
            aiLabel: m.loggedIn ? "管理腾讯视频 VIP 登录账号" : "微信或 QQ 扫码登录腾讯 VIP",
            scroll: "none",
            onSelect: k,
            children: m.loggedIn ? "VIP 已登录" : "VIP 登录"
          }
        ),
        /* @__PURE__ */ i(
          A,
          {
            icon: /* @__PURE__ */ i(st, { size: "1em" }),
            aiLabel: "打开腾讯视频全库搜索",
            scroll: "none",
            onSelect: q,
            children: "搜索"
          }
        ),
        /* @__PURE__ */ i(
          A,
          {
            icon: /* @__PURE__ */ i(qe, { size: "1em" }),
            aiLabel: "刷新当前频道推荐",
            scroll: "none",
            onSelect: C,
            children: "刷新"
          }
        )
      ] })
    ] }),
    e === "choice" && /* @__PURE__ */ g(Ie, { children: [
      /* @__PURE__ */ i("section", { className: "qv-spotlight", children: /* @__PURE__ */ i(We, { mode: "wait", initial: !1, children: b && /* @__PURE__ */ g(
        Pe.div,
        {
          className: "qv-spot-inner",
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, transition: { duration: 0.14 } },
          transition: { duration: 0.42, ease: Te.out },
          children: [
            /* @__PURE__ */ g("div", { className: "qv-meta-row t-caption", children: [
              /* @__PURE__ */ i("span", { className: "qv-chip is-aurora t-footnote", children: b.badge || "极光热播" }),
              b.episodeText && /* @__PURE__ */ i("span", { className: "qv-chip is-emerald t-footnote", children: b.episodeText }),
              [b.typeName, b.year, b.area, b.tags.slice(0, 3).join(" / ")].filter(Boolean).map((l) => /* @__PURE__ */ i("span", { children: l }, l))
            ] }),
            /* @__PURE__ */ i("h1", { className: "qv-spot-title t-title2 t-ellipsis", children: b.title }),
            (b.subtitle || b.synopsis) && /* @__PURE__ */ i("p", { className: "qv-spot-overview t-callout t-clamp2", children: b.subtitle || b.synopsis })
          ]
        },
        b.cid
      ) }) }),
      o && s.heroes.length === 0 && s.shelves.length === 0 ? /* @__PURE__ */ g("div", { className: "qv-center-state", children: [
        /* @__PURE__ */ i("div", { className: "qv-spinner" }),
        /* @__PURE__ */ i("div", { className: "t-headline", children: "正在获取腾讯视频热播榜单…" })
      ] }) : s.shelves.length === 0 && s.heroes.length === 0 ? /* @__PURE__ */ g("div", { className: "qv-center-state", children: [
        /* @__PURE__ */ i("div", { className: "t-title3", children: "当前频道暂未加载到片单" }),
        /* @__PURE__ */ i(F, { id: "qv-choice-empty", children: /* @__PURE__ */ i(A, { size: "lg", autoFocus: !0, icon: /* @__PURE__ */ i(qe, { size: "1em" }), aiLabel: "重试加载", onSelect: C, children: "重试加载" }) })
      ] }) : /* @__PURE__ */ g(le, { maskTop: !0, className: "qv-shelves-scroll", children: [
        s.heroes.length > 0 && /* @__PURE__ */ i(ue, { id: "qv-shelf-heroes", title: "极光重磅首推", children: s.heroes.map((l, x) => B(l, "hero", x === 0, "landscape")) }),
        s.shelves.map((l, x) => /* @__PURE__ */ i(ue, { id: `qv-shelf-${l.id}-${x}`, title: l.title, children: l.items.map(
          (j, W) => B(j, l.id, s.heroes.length === 0 && x === 0 && W === 0, l.aspect)
        ) }, l.id)),
        /* @__PURE__ */ i("div", { className: "qv-rows-tail" })
      ] })
    ] }),
    e !== "choice" && e !== "mine" && /* @__PURE__ */ g("div", { className: "qv-catalog-wrap", children: [
      /* @__PURE__ */ g("div", { className: "qv-filter-bar", children: [
        L.length > 1 ? /* @__PURE__ */ i(
          oe,
          {
            id: `qv-tags-${e}`,
            variant: "glass",
            scroll: "center",
            className: "qv-filter-tags",
            items: L.map((l) => ({ id: l, label: l })),
            value: t,
            onChange: y
          }
        ) : /* @__PURE__ */ i("div", { className: "qv-filter-tags" }),
        X ? /* @__PURE__ */ i(
          oe,
          {
            id: "qv-explore-sub",
            variant: "pill",
            items: si,
            value: e,
            onChange: f
          }
        ) : t === "全部" && /* @__PURE__ */ i(
          oe,
          {
            id: "qv-view-mode",
            variant: "pill",
            items: ai,
            value: G,
            onChange: Z
          }
        )
      ] }),
      t === "全部" && !X && G === "shelves" ? /* @__PURE__ */ i(le, { className: "qv-shelves-subscroll", children: o && s.shelves.length === 0 ? /* @__PURE__ */ g("div", { className: "qv-inline-state", children: [
        /* @__PURE__ */ i("div", { className: "qv-spinner" }),
        /* @__PURE__ */ i("div", { className: "t-callout t-secondary", children: "正在加载频道专题…" })
      ] }) : s.shelves.map((l, x) => /* @__PURE__ */ i(ue, { id: `qv-sub-shelf-${l.id}-${x}`, title: l.title, children: l.items.map(
        (j, W) => B(j, `${e}-${l.id}`, x === 0 && W === 0, l.aspect)
      ) }, l.id)) }) : /* @__PURE__ */ i(le, { ref: V, className: "qv-grid-scroll", children: (t === "全部" ? o : c) && Y.length === 0 ? /* @__PURE__ */ g("div", { className: "qv-inline-state", children: [
        /* @__PURE__ */ i("div", { className: "qv-spinner" }),
        /* @__PURE__ */ i("div", { className: "t-callout t-secondary", children: t === "全部" ? "正在连接腾讯视频片库…" : `正在筛选「${t}」片单…` })
      ] }) : Y.length === 0 ? /* @__PURE__ */ g("div", { className: "qv-inline-state", children: [
        /* @__PURE__ */ i("div", { className: "t-title3", children: "暂未找到相关片源" }),
        /* @__PURE__ */ i(F, { id: "qv-cat-empty", children: /* @__PURE__ */ i(A, { autoFocus: !0, icon: /* @__PURE__ */ i(qe, { size: "1em" }), aiLabel: "重试加载", onSelect: C, children: "重试加载" }) })
      ] }) : /* @__PURE__ */ i(me, { id: `qv-grid-${e}-${t}`, columns: 6, children: Y.map((l, x) => B(l, `${e}-${t}`, x === 0)) }) })
    ] }),
    e === "mine" && /* @__PURE__ */ g("div", { className: "qv-catalog-wrap", children: [
      /* @__PURE__ */ g("div", { className: "qv-filter-bar", children: [
        /* @__PURE__ */ i(
          oe,
          {
            id: "qv-mine-tabs",
            variant: "glass",
            items: [
              { id: "watchlist", label: "在追片单", icon: /* @__PURE__ */ i($e, { size: "1em" }), badge: a.length },
              { id: "history", label: "观看历史", icon: /* @__PURE__ */ i(Ee, { size: "1em" }), badge: h.length }
            ],
            value: d,
            onChange: v
          }
        ),
        /* @__PURE__ */ g(F, { id: "qv-mine-actions", className: "qv-filter-actions", children: [
          /* @__PURE__ */ i(
            A,
            {
              icon: /* @__PURE__ */ i(se, { size: "1em" }),
              className: "qv-btn-vip",
              aiLabel: m.loggedIn ? "切换腾讯视频 VIP 登录账号" : "微信或 QQ 扫码登录腾讯视频 VIP",
              onSelect: k,
              children: m.loggedIn ? "扫码切换 VIP" : "扫码登录 VIP"
            }
          ),
          m.loggedIn && /* @__PURE__ */ i(A, { aiLabel: "退出当前腾讯视频 VIP 登录态", onSelect: u, children: "退出 VIP" }),
          d === "history" && h.length > 0 && /* @__PURE__ */ i(A, { icon: /* @__PURE__ */ i(ei, { size: "1em" }), aiLabel: "清空腾讯视频观看历史", onSelect: _, children: "清空历史" })
        ] })
      ] }),
      /* @__PURE__ */ i(le, { ref: V, className: "qv-grid-scroll", children: d === "watchlist" ? a.length === 0 ? /* @__PURE__ */ g("div", { className: "qv-inline-state", children: [
        /* @__PURE__ */ i("div", { className: "t-title3", children: "在追片单还是空的" }),
        /* @__PURE__ */ i("div", { className: "t-callout t-secondary", children: "浏览任意影片详情并点击「追剧」，即可在此同步管理。" }),
        /* @__PURE__ */ i(F, { id: "qv-mine-empty-wl", children: /* @__PURE__ */ i(
          A,
          {
            size: "lg",
            autoFocus: !0,
            icon: /* @__PURE__ */ i(Ue, { size: "1em" }),
            aiLabel: "去逛逛极光热播",
            onSelect: () => f("choice"),
            children: "去逛逛极光热播"
          }
        ) })
      ] }) : /* @__PURE__ */ i(me, { id: "qv-mine-watchlist", columns: 6, children: a.map(
        (l, x) => B(
          {
            cid: l.cid,
            title: l.title,
            subtitle: l.subtitle,
            posterUrl: l.posterUrl,
            backdropUrl: l.backdropUrl,
            badge: l.badge,
            episodeText: l.episodeText,
            typeName: l.typeName,
            tags: []
          },
          "wl",
          x === 0
        )
      ) }) : h.length === 0 ? /* @__PURE__ */ g("div", { className: "qv-inline-state", children: [
        /* @__PURE__ */ i("div", { className: "t-title3", children: "暂无观看历史" }),
        /* @__PURE__ */ i("div", { className: "t-callout t-secondary", children: "开始播放影片后，系统会自动记录您的播放剧集与续播进度。" }),
        /* @__PURE__ */ i(F, { id: "qv-mine-empty-hist", children: /* @__PURE__ */ i(
          A,
          {
            size: "lg",
            autoFocus: !0,
            icon: /* @__PURE__ */ i(Ue, { size: "1em" }),
            aiLabel: "去逛逛极光热播",
            onSelect: () => f("choice"),
            children: "去逛逛极光热播"
          }
        ) })
      ] }) : /* @__PURE__ */ i(me, { id: "qv-mine-history", columns: 6, children: h.map((l, x) => /* @__PURE__ */ i(
        ve,
        {
          autoFocus: x === 0,
          image: l.posterUrl || l.backdropUrl,
          title: l.title,
          subtitle: l.episodeTitle,
          progress: l.durationSec > 0 ? Math.min(1, l.progressSec / l.durationSec) : void 0,
          aspect: "poster",
          onFocus: () => D({
            cid: l.cid,
            vid: l.vid,
            title: l.title,
            subtitle: l.episodeTitle,
            posterUrl: l.posterUrl,
            backdropUrl: l.backdropUrl,
            tags: []
          }),
          onSelect: () => T(l)
        },
        `${l.cid}-${l.vid}`
      )) }) })
    ] })
  ] });
};
function li(e) {
  if (!Number.isFinite(e) || e <= 0) return "";
  const t = Math.round(e / 60);
  if (t >= 60) {
    const s = Math.floor(t / 60), o = t % 60;
    return `${s}小时${o > 0 ? `${o}分` : ""}`;
  }
  return `${Math.max(1, t)}分钟`;
}
const ci = ({
  detail: e,
  loading: t,
  episodes: s,
  activeTabIndex: o,
  episodesLoading: r,
  inWatchlist: c,
  historyItem: a,
  vipAuth: h,
  onOpenVipLogin: d,
  onSelectEpisodeTab: m,
  onPlayEpisode: f,
  onToggleWatchlist: y,
  onOpenCover: v,
  onSearchActor: k,
  onBack: u
}) => {
  const { launch: q, setAiOpen: C } = Ze(), [M, T] = P(!1);
  if (pt(() => M ? (T(!1), !0) : !1), K(() => {
    T(!1);
  }, [e == null ? void 0 : e.cid]), t && !e)
    return /* @__PURE__ */ i("div", { className: "qv-root", children: /* @__PURE__ */ g("div", { className: "qv-center-state", children: [
      /* @__PURE__ */ i("div", { className: "qv-spinner" }),
      /* @__PURE__ */ i("div", { className: "t-headline", children: "正在加载腾讯视频详情与选集…" })
    ] }) });
  if (!e)
    return /* @__PURE__ */ i("div", { className: "qv-root", children: /* @__PURE__ */ g("div", { className: "qv-center-state", children: [
      /* @__PURE__ */ i("div", { className: "t-title3", children: "暂时无法加载影片详情" }),
      /* @__PURE__ */ i(F, { id: "qv-detail-err", children: /* @__PURE__ */ i(A, { size: "lg", autoFocus: !0, icon: /* @__PURE__ */ i(Me, { size: "1em" }), aiLabel: "返回上一页", onSelect: u, children: "返回" }) })
    ] }) });
  const _ = s.length > 0 ? s : e.episodes, b = a ? _.find((I) => I.vid === a.vid) || {
    vid: a.vid,
    cid: e.cid,
    title: a.episodeTitle,
    playTitle: `${e.title} ${a.episodeTitle}`,
    subtitle: "",
    durationSec: a.durationSec,
    imageUrl: e.backdropUrl,
    isTrailer: !1
  } : _[0] || e.trailers[0], D = e.backdropUrl || e.posterUrl, G = D === e.posterUrl, Z = _.every((I) => (I.title || "").length <= 6), V = [e.typeName, e.genres.join(" / "), e.actors.slice(0, 4).join(" / ")].filter(Boolean).join(" · ");
  return /* @__PURE__ */ g("div", { className: "qv-root", children: [
    /* @__PURE__ */ g("div", { className: "qv-backdrop-wrap", children: [
      D && /* @__PURE__ */ i(
        Pe.img,
        {
          src: D,
          className: `qv-backdrop ${G ? "is-poster" : ""}`,
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.6, ease: Te.out },
          alt: ""
        },
        D
      ),
      /* @__PURE__ */ i("div", { className: "qv-ambient-glow" }),
      /* @__PURE__ */ i("div", { className: "qv-scrim" })
    ] }),
    /* @__PURE__ */ g(le, { className: "qv-detail", children: [
      /* @__PURE__ */ g("div", { className: "qv-detail-topbar", children: [
        /* @__PURE__ */ i(F, { id: "qv-detail-back-bar", children: /* @__PURE__ */ i(A, { icon: /* @__PURE__ */ i(Me, { size: "1em" }), scroll: "top", aiLabel: "返回腾讯视频首页", onSelect: u, children: "返回" }) }),
        /* @__PURE__ */ g("span", { className: `qv-chip t-footnote ${h.loggedIn ? "is-vip" : "is-aurora"}`, children: [
          /* @__PURE__ */ i(se, { size: "0.9em" }),
          h.loggedIn ? "VIP 会员已授权" : "腾讯第一方原生内核"
        ] })
      ] }),
      /* @__PURE__ */ g("section", { className: "qv-detail-hero", children: [
        /* @__PURE__ */ i("div", { className: "qv-detail-poster-wrap", children: e.posterUrl || e.backdropUrl ? /* @__PURE__ */ i("img", { src: e.posterUrl || e.backdropUrl, alt: e.title }) : /* @__PURE__ */ i("div", { className: "tv-poster-fallback t-headline", children: e.title }) }),
        /* @__PURE__ */ g("div", { className: "qv-detail-info", children: [
          /* @__PURE__ */ g("div", { className: "qv-detail-chips", children: [
            /* @__PURE__ */ i("span", { className: "qv-chip is-aurora t-footnote", children: e.typeName }),
            e.updateText && /* @__PURE__ */ i("span", { className: "qv-chip is-emerald t-footnote", children: e.updateText }),
            e.freeCount > 0 && /* @__PURE__ */ g("span", { className: "qv-chip is-vip t-footnote", children: [
              "前 ",
              e.freeCount,
              " 集免费看"
            ] })
          ] }),
          /* @__PURE__ */ g("div", { className: "qv-detail-title-row", children: [
            /* @__PURE__ */ i("h1", { className: "qv-detail-title t-title2", children: e.title }),
            e.year && /* @__PURE__ */ g("span", { className: "qv-detail-year t-title3", children: [
              "(",
              e.year,
              ")"
            ] })
          ] }),
          e.subtitle && /* @__PURE__ */ i("div", { className: "t-caption t-secondary", children: e.subtitle }),
          /* @__PURE__ */ g("div", { className: "qv-status-card", children: [
            /* @__PURE__ */ i(Kt, { size: "1.3em", style: { color: h.loggedIn ? "#fbd996" : "#84c5ff" } }),
            /* @__PURE__ */ g("div", { className: "qv-status-meta", children: [
              /* @__PURE__ */ i("div", { className: "t-callout", style: { fontWeight: "var(--fw-semibold)" }, children: h.loggedIn ? "VIP 会员正片已解锁 · 蓝光 1080P" : "极光原生 DRM 解码引擎" }),
              /* @__PURE__ */ g("div", { className: "t-footnote t-secondary", children: [
                _.length > 0 ? `共 ${_.length} 个正片分集` : "点击播放直连官方解码画布",
                h.loggedIn ? " · 支持无缝续播与倍速控制" : " · 试看后可原地微信/QQ 扫码解锁整集"
              ] })
            ] })
          ] }),
          V && /* @__PURE__ */ i("div", { className: "t-caption t-secondary", children: V }),
          e.synopsis && /* @__PURE__ */ i(
            lt,
            {
              as: "button",
              className: "qv-intro-btn",
              aiLabel: "展开完整剧情简介",
              onSelect: () => T(!0),
              children: /* @__PURE__ */ i("p", { className: "t-callout t-clamp2", style: { margin: 0 }, children: e.synopsis })
            }
          ),
          /* @__PURE__ */ g(F, { id: "qv-detail-actions", className: "qv-detail-actions", children: [
            b && /* @__PURE__ */ i(
              A,
              {
                size: "lg",
                autoFocus: !0,
                scroll: "top",
                className: "qv-btn-primary",
                icon: /* @__PURE__ */ i(Qe, { size: "1em", fill: "currentColor", strokeWidth: 0 }),
                aiLabel: a ? `继续播放 ${a.episodeTitle}` : `立即播放 ${e.title}`,
                onSelect: () => f(b, _.length > 0 ? _ : [b]),
                children: a ? `继续看 · ${a.episodeTitle}` : "立即播放"
              }
            ),
            /* @__PURE__ */ i(
              A,
              {
                size: "lg",
                autoFocus: !b,
                scroll: "top",
                active: c,
                className: c ? "qv-btn-watch-active" : void 0,
                icon: c ? /* @__PURE__ */ i(Zt, { size: "1em" }) : /* @__PURE__ */ i($e, { size: "1em" }),
                aiLabel: c ? `取消追剧 ${e.title}` : `加入在追片单 ${e.title}`,
                onSelect: y,
                children: c ? "已在追" : "追剧"
              }
            ),
            /* @__PURE__ */ i(
              A,
              {
                size: "lg",
                scroll: "top",
                className: "qv-btn-vip",
                icon: /* @__PURE__ */ i(se, { size: "1em" }),
                aiLabel: h.loggedIn ? "管理或切换腾讯 VIP 登录账号" : "微信或 QQ 扫码登录腾讯视频 VIP",
                onSelect: d,
                children: h.loggedIn ? "VIP 已授权" : "扫码登录 VIP"
              }
            ),
            /* @__PURE__ */ i(
              A,
              {
                scroll: "top",
                icon: /* @__PURE__ */ i(it, { size: "1em" }),
                aiLabel: `查看《${e.title}》豆瓣评分与口碑短评`,
                onSelect: () => q("douban", { route: "search", params: { query: e.title } }),
                children: "豆瓣口碑"
              }
            ),
            /* @__PURE__ */ i(
              A,
              {
                scroll: "top",
                icon: /* @__PURE__ */ i(at, { size: "1em" }),
                aiLabel: `让 Cora AI 介绍《${e.title}》看点`,
                onSelect: () => {
                  C(!0), re.ai.sendMessage(
                    `我在腾讯视频浏览《${e.title}》（${e.genres.join("/")}，${e.actors.slice(0, 4).join("、")}主演），用两三句话帮我总结看点，值不值得追？`
                  );
                },
                children: "Cora 导览"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ g("div", { className: "qv-detail-sections", children: [
        (_.length > 0 || e.episodeTabs.length > 0) && /* @__PURE__ */ g("section", { className: "qv-section-block", children: [
          /* @__PURE__ */ g("div", { className: "qv-section-head", children: [
            /* @__PURE__ */ i("h2", { className: "qv-section-heading", children: "剧集选集" }),
            /* @__PURE__ */ i("span", { className: "t-footnote t-secondary", children: e.updateText })
          ] }),
          e.episodeTabs.length > 1 && /* @__PURE__ */ i("div", { className: "qv-ep-tabs-wrap", children: /* @__PURE__ */ i(
            oe,
            {
              id: "qv-ep-tabs",
              variant: "glass",
              scroll: "center",
              items: e.episodeTabs.map((I, L) => ({ id: String(L), label: `${I.label} 集` })),
              value: String(o),
              onChange: (I) => m(Number(I))
            }
          ) }),
          r ? /* @__PURE__ */ i("div", { className: "qv-inline-state", children: /* @__PURE__ */ i("div", { className: "qv-spinner" }) }) : /* @__PURE__ */ i(F, { id: "qv-ep-grid", className: `qv-ep-grid ${Z ? "" : "is-wide"}`, children: _.map((I, L) => {
            const z = (a == null ? void 0 : a.vid) === I.vid;
            return /* @__PURE__ */ g(
              ge,
              {
                variant: "surface",
                padding: "sm",
                active: z,
                className: "qv-ep-card",
                aiLabel: `播放 ${I.playTitle}`,
                onSelect: () => f(I, _),
                children: [
                  /* @__PURE__ */ g("div", { className: "qv-ep-card-head", children: [
                    /* @__PURE__ */ i("span", { className: "qv-ep-num", children: I.title || `第 ${L + 1} 集` }),
                    I.badge ? /* @__PURE__ */ i("span", { className: "qv-chip is-vip t-footnote", children: I.badge }) : I.durationSec > 0 ? /* @__PURE__ */ i("span", { className: "qv-ep-sub", style: { width: "auto" }, children: li(I.durationSec) }) : null
                  ] }),
                  /* @__PURE__ */ i("div", { className: "qv-ep-sub", children: I.subtitle || I.playTitle })
                ]
              },
              I.vid
            );
          }) })
        ] }),
        e.trailers.length > 0 && /* @__PURE__ */ g("section", { className: "qv-section-block", children: [
          /* @__PURE__ */ i("h2", { className: "qv-section-heading", style: { padding: "0 var(--safe-x)" }, children: "精彩花絮与预告" }),
          /* @__PURE__ */ i(F, { id: "qv-detail-trailers", className: "qv-h-scroll", children: e.trailers.map((I) => /* @__PURE__ */ g(
            ge,
            {
              variant: "media",
              padding: "none",
              scroll: "center",
              className: "qv-media-card",
              aiLabel: `播放预告花絮 ${I.playTitle}`,
              onSelect: () => f(I, e.trailers),
              children: [
                I.imageUrl || e.backdropUrl ? /* @__PURE__ */ i("img", { src: I.imageUrl || e.backdropUrl, alt: I.playTitle, loading: "lazy" }) : /* @__PURE__ */ i("div", { className: "tv-poster-fallback t-caption", children: I.playTitle }),
                /* @__PURE__ */ g("span", { className: "qv-media-badge t-footnote", children: [
                  /* @__PURE__ */ i(Qe, { size: "0.9em", fill: "currentColor", strokeWidth: 0 }),
                  I.playTitle
                ] })
              ]
            },
            I.vid
          )) })
        ] }),
        e.actors.length > 0 && /* @__PURE__ */ g("section", { className: "qv-section-block", children: [
          /* @__PURE__ */ i("h2", { className: "qv-section-heading", style: { padding: "0 var(--safe-x)" }, children: "主创与演职员" }),
          /* @__PURE__ */ i(F, { id: "qv-detail-actors", className: "qv-h-scroll", children: e.actors.map((I) => /* @__PURE__ */ g(
            ge,
            {
              variant: "surface",
              padding: "sm",
              scroll: "center",
              className: "qv-cast-card",
              aiLabel: `搜索主演 ${I} 的作品`,
              onSelect: () => k(I),
              children: [
                /* @__PURE__ */ i("div", { className: "qv-cast-avatar", children: I.slice(0, 1) }),
                /* @__PURE__ */ i("div", { className: "t-caption t-ellipsis", style: { width: "100%" }, children: I }),
                /* @__PURE__ */ i("div", { className: "qv-cast-role t-footnote t-ellipsis", children: "点击搜作品" })
              ]
            },
            I
          )) })
        ] }),
        e.related.length > 0 && /* @__PURE__ */ i(ue, { id: "qv-detail-related", title: "猜你喜欢", children: e.related.map((I) => /* @__PURE__ */ i(
          ve,
          {
            aspect: "poster",
            image: I.posterUrl || I.backdropUrl,
            title: I.title,
            subtitle: I.episodeText || I.subtitle,
            badge: I.badge,
            onSelect: () => v(I)
          },
          I.cid
        )) })
      ] })
    ] }),
    /* @__PURE__ */ i(
      Le,
      {
        id: "qqvideo-intro",
        open: M,
        onClose: () => T(!1),
        title: e.title,
        subtitle: [e.year, e.typeName, e.genres.join(" / ")].filter(Boolean).join(" · "),
        children: /* @__PURE__ */ g("div", { className: "qv-sheet-copy", children: [
          /* @__PURE__ */ i("div", { className: "t-body", children: e.synopsis }),
          e.actors.length > 0 && /* @__PURE__ */ g("div", { className: "t-caption t-secondary", style: { display: "flex", alignItems: "center", gap: "var(--s-1)" }, children: [
            /* @__PURE__ */ i(Ee, { size: "1em" }),
            "主演：",
            e.actors.join(" / ")
          ] })
        ] })
      }
    )
  ] });
}, di = [
  { id: "sd", label: "流畅 270P" },
  { id: "hd", label: "高清 480P" },
  { id: "shd", label: "超清 720P" },
  { id: "fhd", label: "蓝光 1080P" }
], pi = {
  sd: "流畅 270P",
  hd: "高清 480P",
  shd: "超清 720P",
  fhd: "蓝光 1080P"
}, hi = ({
  cover: e,
  episode: t,
  episodeList: s,
  initialProgressSec: o = 0,
  initialDefn: r,
  onSaveProgress: c,
  onSwitchEpisode: a,
  onExit: h
}) => {
  const d = ct(), m = Ye("qqvideo"), [f, y] = P(r), [v, k] = P(!d), [u, q] = P(null), [C, M] = P(null), [T, _] = P(!1), [b, D] = P(!1), [G, Z] = P(0), [V, I] = P({
    isPreview: !1,
    previewDurationSec: 0
  }), L = s.findIndex((w) => w.vid === t.vid), z = L >= 0 && L + 1 < s.length ? s[L + 1] : null;
  K(() => {
    if (M(null), D(!1), Z(0), I({ isPreview: !1, previewDurationSec: 0 }), d) {
      k(!1), q(null);
      return;
    }
    let w = !0;
    return k(!0), zt(t.vid, f).then((E) => {
      w && (q(E), k(!1));
    }), () => {
      w = !1;
    };
  }, [d, t.vid, f]);
  const Y = d ? !v && b && !m.status.loggedIn : !v && ((u == null ? void 0 : u.state) === "vip_only" || b || !!C || !(u != null && u.url)), X = d ? V.isPreview : !!(u && u.durationSec > 360 && G > 0 && G < u.durationSec * 0.65), H = Y ? /* @__PURE__ */ i("div", { className: "qv-vip-gate", children: /* @__PURE__ */ g("div", { className: "qv-vip-gate-card", children: [
    /* @__PURE__ */ g("span", { className: "qv-chip is-vip t-footnote", children: [
      /* @__PURE__ */ i(se, { size: "1em" }),
      "腾讯视频 VIP 会员正片授权"
    ] }),
    /* @__PURE__ */ i("div", { className: "t-title2", children: t.playTitle || e.title }),
    /* @__PURE__ */ i("div", { className: "t-callout t-secondary", children: b ? "免费试看片段已结束。使用手机微信或 QQ 扫码登录腾讯 VIP 后，将原地自动解锁完整正片，全程不跳转网页。" : C || (u == null ? void 0 : u.message) || "该集受版权保护或 VIP 会员限制，请在当前原生界面扫码授权播放。" }),
    /* @__PURE__ */ g(F, { id: "qv-vip-gate-actions", className: "qv-detail-actions", children: [
      /* @__PURE__ */ i(
        A,
        {
          size: "lg",
          autoFocus: !0,
          className: "qv-btn-primary",
          icon: /* @__PURE__ */ i(se, { size: "1em" }),
          aiLabel: "微信或 QQ 扫码登录腾讯视频 VIP 解锁正片",
          onSelect: () => {
            D(!1), M(null), m.openLogin();
          },
          children: "微信 / QQ 扫码登录腾讯 VIP"
        }
      ),
      z && /* @__PURE__ */ i(
        A,
        {
          size: "lg",
          icon: /* @__PURE__ */ i(Xt, { size: "1em" }),
          aiLabel: `切换到下一集 ${z.playTitle}`,
          onSelect: () => a(z),
          children: "下一集"
        }
      ),
      /* @__PURE__ */ i(
        A,
        {
          size: "lg",
          icon: /* @__PURE__ */ i(Me, { size: "1em" }),
          aiLabel: "返回剧集详情页",
          onSelect: h,
          children: "返回选集"
        }
      )
    ] })
  ] }) }) : void 0;
  return /* @__PURE__ */ i(
    ft,
    {
      scopeId: "qqvideo-player-scope",
      drmRequest: d ? {
        provider: "qqvideo",
        mediaId: t.vid,
        collectionId: e.cid,
        quality: f,
        startSeconds: o
      } : void 0,
      src: d || u == null ? void 0 : u.url,
      mediaKey: t.vid,
      title: t.playTitle || e.title,
      subtitle: e.title !== t.playTitle ? e.title : void 0,
      badges: /* @__PURE__ */ g(Ie, { children: [
        /* @__PURE__ */ i("span", { className: "qv-chip is-aurora t-footnote", children: pi[f] || f }),
        m.status.loggedIn ? /* @__PURE__ */ i("span", { className: "qv-chip is-vip t-footnote", children: "官方授权内核 · VIP 已就绪" }) : X ? /* @__PURE__ */ i("span", { className: "qv-chip is-vip t-footnote", children: "试看片段 · 扫码登录解锁整集" }) : /* @__PURE__ */ i("span", { className: "qv-chip is-emerald t-footnote", children: "原生解码内核" })
      ] }),
      topRightActions: /* @__PURE__ */ i(
        A,
        {
          icon: /* @__PURE__ */ i(se, { size: "1em" }),
          className: "qv-btn-vip",
          aiLabel: m.status.loggedIn ? "管理或重新扫码腾讯 VIP 账号" : "微信或 QQ 扫码登录腾讯视频 VIP",
          onSelect: () => void m.openLogin(),
          children: m.status.loggedIn ? "VIP 已登录" : "扫码登录 VIP"
        }
      ),
      extraControls: s.length > 1 ? /* @__PURE__ */ g(
        A,
        {
          icon: /* @__PURE__ */ i(Jt, { size: "1em" }),
          aiLabel: "打开选集列表",
          onSelect: () => _(!0),
          children: [
            "选集 (",
            s.length,
            ")"
          ]
        }
      ) : void 0,
      loading: v,
      loadingText: `正在启动官方高清解码内核 · ${t.playTitle}`,
      gateOverlay: H,
      initialTimeSec: o,
      durationHintSec: (u == null ? void 0 : u.durationSec) || t.durationSec,
      qualities: di,
      activeQualityId: f,
      onChangeQuality: (w) => {
        const E = w;
        y(E), Ft(E);
      },
      onNext: z ? () => a(z) : void 0,
      overlayOpen: T,
      onSaveProgress: (w, E) => c(t, w, E),
      onDurationLoaded: Z,
      onPreviewStateChange: I,
      onEnded: () => {
        X && !m.status.loggedIn ? D(!0) : z ? a(z) : h();
      },
      onError: (w) => M(w || "视频加载受限，可扫码登录 VIP 后重试"),
      onExit: h,
      children: /* @__PURE__ */ i(
        Le,
        {
          id: "qqvideo-player-episodes",
          open: T,
          size: "tall",
          onClose: () => _(!1),
          title: `${e.title} · 剧集选集`,
          subtitle: "选择任意集数立即切换播放",
          children: /* @__PURE__ */ i(F, { id: "qv-player-ep-grid", className: "qv-drawer-grid", children: s.map((w) => /* @__PURE__ */ g(
            ge,
            {
              variant: "surface",
              padding: "sm",
              active: w.vid === t.vid,
              className: "qv-ep-card",
              aiLabel: `切换到 ${w.playTitle}`,
              onSelect: () => {
                _(!1), a(w);
              },
              children: [
                /* @__PURE__ */ g("div", { className: "qv-ep-card-head", children: [
                  /* @__PURE__ */ i("span", { className: "qv-ep-num", children: w.title || w.vid }),
                  w.badge && /* @__PURE__ */ i("span", { className: "qv-chip is-vip t-footnote", children: w.badge })
                ] }),
                /* @__PURE__ */ i("div", { className: "qv-ep-sub", children: w.subtitle || w.playTitle })
              ]
            },
            w.vid
          )) })
        }
      )
    }
  );
}, ui = ({ open: e, initialQuery: t = "", onClose: s, onSelectCard: o }) => {
  const [r, c] = P(t), [a, h] = P([]), [d, m] = P(!1), [f, y] = P(() => xe());
  return K(() => {
    e && (y(xe()), t && c(t));
  }, [e, t]), K(() => {
    if (!e) return;
    const v = r.trim();
    if (!v) {
      h([]), m(!1);
      return;
    }
    let k = !0;
    m(!0);
    const u = window.setTimeout(async () => {
      const q = await te(v, 0);
      k && (h(q), m(!1), y($t(v)));
    }, 300);
    return () => {
      k = !1, window.clearTimeout(u);
    };
  }, [e, r]), /* @__PURE__ */ i(
    Le,
    {
      id: "qqvideo-search",
      open: e,
      size: "tall",
      onClose: s,
      title: "腾讯视频全库搜索",
      subtitle: "支持剧集、电影、综艺、动漫及演员关键词检索",
      children: /* @__PURE__ */ g("div", { className: "qv-search-sheet", children: [
        /* @__PURE__ */ g(F, { id: "qv-search-bar", className: "qv-search-bar-row", children: [
          /* @__PURE__ */ i(
            mt,
            {
              value: r,
              onChange: c,
              placeholder: "输入片名、剧名或演员…",
              icon: /* @__PURE__ */ i(st, { size: "1.1em" }),
              autoFocus: !t,
              aiLabel: "输入关键词搜索腾讯视频",
              className: "qv-search-input-flex"
            }
          ),
          r && /* @__PURE__ */ i(
            A,
            {
              icon: /* @__PURE__ */ i(ti, { size: "1em" }),
              aiLabel: "清空搜索词",
              onSelect: () => {
                c(""), h([]);
              },
              children: "清空"
            }
          )
        ] }),
        !r.trim() && /* @__PURE__ */ g(Ie, { children: [
          f.length > 0 && /* @__PURE__ */ g("div", { style: { display: "flex", flexDirection: "column", gap: "var(--s-2)" }, children: [
            /* @__PURE__ */ i("div", { className: "t-caption t-secondary", children: "最近搜索" }),
            /* @__PURE__ */ i(F, { id: "qv-search-history", className: "qv-chip-row", children: f.map((v) => /* @__PURE__ */ i(A, { aiLabel: `搜索 ${v}`, onSelect: () => c(v), children: v }, `hist-${v}`)) })
          ] }),
          /* @__PURE__ */ g("div", { style: { display: "flex", flexDirection: "column", gap: "var(--s-2)" }, children: [
            /* @__PURE__ */ i("div", { className: "t-caption t-secondary", children: "全网热搜" }),
            /* @__PURE__ */ i(F, { id: "qv-search-hot", className: "qv-chip-row", children: _t.map((v) => /* @__PURE__ */ i(A, { aiLabel: `搜索 ${v}`, onSelect: () => c(v), children: v }, v)) })
          ] })
        ] }),
        d && /* @__PURE__ */ g("div", { className: "qv-inline-state", children: [
          /* @__PURE__ */ i("div", { className: "qv-spinner" }),
          /* @__PURE__ */ g("div", { className: "t-callout t-secondary", children: [
            "正在腾讯视频片库搜索「",
            r.trim(),
            "」…"
          ] })
        ] }),
        !d && r.trim() && a.length === 0 && /* @__PURE__ */ g("div", { className: "qv-inline-state", children: [
          /* @__PURE__ */ g("div", { className: "t-title3", children: [
            "未找到「",
            r.trim(),
            "」相关片源"
          ] }),
          /* @__PURE__ */ i("div", { className: "t-callout t-secondary", children: "请尝试简短片名或更换关键词" })
        ] }),
        !d && a.length > 0 && /* @__PURE__ */ i(me, { id: "qv-search-results", columns: 6, className: "qv-search-grid-pad", children: a.map((v, k) => /* @__PURE__ */ i(
          ve,
          {
            autoFocus: !!t && k === 0,
            image: v.posterUrl || v.backdropUrl,
            title: v.title,
            subtitle: [v.typeName, v.episodeText || v.year].filter(Boolean).join(" · "),
            badge: v.badge,
            aspect: "poster",
            onSelect: () => {
              s(), o(v);
            }
          },
          v.cid
        )) })
      ] })
    }
  );
}, mi = [], gi = [];
function vi(e) {
  if (typeof e != "string" || !e.trim()) return "";
  try {
    const t = new URL(e);
    return (t.searchParams.get("q") || t.searchParams.get("query") || "").trim();
  } catch {
    return "";
  }
}
const yi = ({ launch: e }) => {
  var Re, je;
  const { toast: t } = Ze(), [s] = dt(), o = he(s), r = Ye("qqvideo"), [c] = Se(R, (n) => n.watchlists[o.id] || mi), [a] = Se(R, (n) => n.history[o.id] || gi), [h] = Se(R, (n) => n.preferredDefn), d = vt({ key: "browse", routeType: "browse" }), [m, f] = P("choice"), [y, v] = P("全部"), [k, u] = P("watchlist"), [q, C] = P({}), [M, T] = P(!1), [_, b] = P([]), [D, G] = P(!1), [Z, V] = P(!1), [I, L] = P(""), [z, Y] = P({}), X = et(""), H = q[m] || { heroes: [], shelves: [] }, w = pe(async (n, p = !1) => {
    if (n !== "mine") {
      T(!0);
      try {
        const N = await Fe(n, p);
        C((S) => ({ ...S, [n]: N }));
      } finally {
        T(!1);
      }
    }
  }, []);
  K(() => {
    w(m, !1);
  }, [m, w]), K(() => {
    if (y === "全部" || m === "mine") {
      b([]);
      return;
    }
    let n = !0;
    return G(!0), At(m, y, q[m]).then((p) => {
      n && (b(p), G(!1));
    }), () => {
      n = !1;
    };
  }, [m, y, q]);
  const E = pe(
    async (n, p) => {
      const N = `detail:${n}`;
      d.push({ key: N, routeType: "detail", cid: n, seed: p }), Y((U) => ({
        ...U,
        [n]: U[n] || {
          detail: null,
          loading: !0,
          episodes: [],
          activeTabIndex: 0,
          episodesLoading: !1
        }
      }));
      const S = await ie(n, p);
      Y((U) => ({
        ...U,
        [n]: {
          detail: S,
          loading: !1,
          episodes: (S == null ? void 0 : S.episodes) || [],
          activeTabIndex: 0,
          episodesLoading: !1
        }
      }));
    },
    [d]
  ), B = pe(
    (n, p, N) => {
      const S = Be(o.id, n.cid), U = S && S.vid === p.vid ? S.progressSec : 0;
      d.push({
        key: `play:${n.cid}:${p.vid}`,
        routeType: "player",
        cid: n.cid,
        title: n.title,
        posterUrl: n.posterUrl,
        backdropUrl: n.backdropUrl,
        episode: p,
        episodeList: N,
        initialProgressSec: U
      });
    },
    [o.id, d]
  );
  K(() => {
    const n = JSON.stringify(e || {});
    if (!(e != null && e.route) || X.current === n) return;
    X.current = n;
    const p = e.params || {};
    if (e.route === "browse" && typeof p.channel == "string") {
      const N = p.channel;
      ne.some((S) => S.key === N) && (d.reset({ key: "browse", routeType: "browse" }), f(N), v("全部"));
    } else if (e.route === "search") {
      const N = typeof p.query == "string" && p.query.trim() || typeof p.keyword == "string" && p.keyword.trim() || vi(p.url);
      N && L(N), V(!0);
    } else if (e.route === "detail" && typeof p.cid == "string" && p.cid.trim())
      E(p.cid.trim());
    else if (e.route === "play" && typeof p.cid == "string" && p.cid.trim()) {
      const N = p.cid.trim(), S = typeof p.vid == "string" ? p.vid.trim() : "";
      ie(N).then((U) => {
        if (!U) return;
        const J = U.episodes.length ? U.episodes : U.trailers, Q = S && J.find((ot) => ot.vid === S) || J[0];
        Q ? B(U, Q, J) : E(N);
      });
    }
  }, [e, E, B]);
  const ee = d.current, l = ee.routeType === "detail" ? z[ee.cid] : void 0;
  ht(
    ee.routeType === "player" ? null : {
      scene: "app.installed",
      activeAppName: (Re = l == null ? void 0 : l.detail) != null && Re.title ? `腾讯视频 · ${l.detail.title}` : "腾讯视频"
    }
  ), ut({
    appId: "qqvideo",
    profile: o.name,
    route: ee.routeType,
    channel: m,
    activeTag: y,
    searchOpen: Z,
    detailTitle: (je = l == null ? void 0 : l.detail) == null ? void 0 : je.title,
    episodeCount: l == null ? void 0 : l.episodes.length,
    playingTitle: ee.routeType === "player" ? ee.episode.playTitle : void 0,
    watchlistCount: c.length,
    historyCount: a.length
  }), de("switch_channel", (n) => {
    const p = String(n.channel || "choice");
    return ne.some((N) => N.key === p) ? (d.reset({ key: "browse", routeType: "browse" }), f(p), v("全部"), { ok: !0, channel: p }) : { ok: !1, error: `未知频道 ${p}` };
  }), de("search_videos", (n) => {
    const p = String(n.query || n.keyword || "").trim();
    return p ? (L(p), V(!0), { ok: !0, query: p }) : { ok: !1, error: "请提供搜索关键词" };
  }), de("open_cover_detail", async (n) => {
    const p = String(n.cid || "").trim();
    return p ? (await E(p), { ok: !0, cid: p }) : { ok: !1, error: "缺少 cid" };
  }), de("play_video", async (n) => {
    const p = String(n.cid || "").trim(), N = String(n.vid || "").trim();
    if (!p) return { ok: !1, error: "缺少 cid" };
    const S = await ie(p);
    if (!S) return { ok: !1, error: "未找到对应影片" };
    const U = S.episodes.length ? S.episodes : S.trailers, J = N && U.find((Q) => Q.vid === N) || U[0];
    return J ? (B(S, J, U), { ok: !0, title: S.title, episode: J.playTitle }) : { ok: !1, error: "该影片暂无可播放剧集" };
  });
  const x = async (n, p) => {
    var J;
    const N = z[n], S = (J = N == null ? void 0 : N.detail) == null ? void 0 : J.episodeTabs[p];
    if (!N || !S) return;
    Y((Q) => ({
      ...Q,
      [n]: { ...Q[n], activeTabIndex: p, episodesLoading: !0 }
    }));
    const U = await Je(n, S.pageContext);
    Y((Q) => ({
      ...Q,
      [n]: {
        ...Q[n],
        episodes: U.episodes.length > 0 ? U.episodes : Q[n].episodes,
        episodesLoading: !1
      }
    }));
  }, j = pe(
    (n, p, N, S) => {
      Dt(o.id, {
        cid: n.cid,
        vid: p.vid,
        title: n.title,
        posterUrl: n.posterUrl,
        backdropUrl: n.backdropUrl,
        episodeTitle: p.playTitle || p.title,
        progressSec: N,
        durationSec: S
      });
    },
    [o.id]
  ), W = (n) => {
    const p = Ke(o.id, n);
    t(p ? `已将《${n.title}》加入在追片单` : `已从在追片单移除《${n.title}》`);
  }, rt = async (n) => {
    const p = await ie(n.cid, {
      cid: n.cid,
      title: n.title,
      posterUrl: n.posterUrl,
      backdropUrl: n.backdropUrl
    }), N = p != null && p.episodes.length ? p.episodes : [], S = N.find((U) => U.vid === n.vid) || {
      vid: n.vid,
      cid: n.cid,
      title: n.episodeTitle,
      playTitle: `${n.title} ${n.episodeTitle}`,
      subtitle: "",
      durationSec: n.durationSec,
      imageUrl: n.backdropUrl || n.posterUrl,
      isTrailer: !1
    };
    B(
      {
        cid: n.cid,
        title: n.title,
        posterUrl: n.posterUrl,
        backdropUrl: n.backdropUrl
      },
      S,
      N.length > 0 ? N : [S]
    );
  };
  return /* @__PURE__ */ g(Ie, { children: [
    /* @__PURE__ */ i(
      gt,
      {
        stack: d.stack,
        onPop: d.pop,
        renderScreen: (n) => {
          if (n.routeType === "detail") {
            const p = z[n.cid] || {
              detail: null,
              loading: !0,
              episodes: [],
              activeTabIndex: 0,
              episodesLoading: !1
            }, N = p.detail;
            return /* @__PURE__ */ i(
              ci,
              {
                detail: N,
                loading: p.loading,
                episodes: p.episodes,
                activeTabIndex: p.activeTabIndex,
                episodesLoading: p.episodesLoading,
                inWatchlist: He(o.id, n.cid),
                historyItem: Be(o.id, n.cid),
                vipAuth: r.status,
                onOpenVipLogin: () => void r.openLogin(),
                onSelectEpisodeTab: (S) => void x(n.cid, S),
                onPlayEpisode: (S, U) => {
                  N && B(N, S, U);
                },
                onToggleWatchlist: () => {
                  N && W({
                    cid: N.cid,
                    title: N.title,
                    subtitle: N.subtitle,
                    posterUrl: N.posterUrl,
                    backdropUrl: N.backdropUrl,
                    episodeText: N.updateText,
                    typeName: N.typeName,
                    tags: N.genres
                  });
                },
                onOpenCover: (S) => void E(S.cid, S),
                onSearchActor: (S) => {
                  L(S), V(!0);
                },
                onBack: () => d.pop()
              }
            );
          }
          return n.routeType === "player" ? /* @__PURE__ */ i(
            hi,
            {
              cover: {
                cid: n.cid,
                title: n.title,
                posterUrl: n.posterUrl,
                backdropUrl: n.backdropUrl
              },
              episode: n.episode,
              episodeList: n.episodeList,
              initialProgressSec: n.initialProgressSec,
              initialDefn: h,
              onSaveProgress: (p, N, S) => j(n, p, N, S),
              onSwitchEpisode: (p) => {
                B(
                  {
                    cid: n.cid,
                    title: n.title,
                    posterUrl: n.posterUrl,
                    backdropUrl: n.backdropUrl
                  },
                  p,
                  n.episodeList
                );
              },
              onExit: () => d.pop()
            }
          ) : /* @__PURE__ */ i(
            ni,
            {
              channel: m,
              activeTag: y,
              feed: H,
              feedLoading: M,
              tagItems: _,
              tagLoading: D,
              watchlist: c,
              history: a,
              mineTab: k,
              vipAuth: r.status,
              isInWatchlistFn: (p) => He(o.id, p),
              onSelectChannel: (p) => {
                f(p), v("全部");
              },
              onSelectTag: v,
              onSelectMineTab: u,
              onOpenVipLogin: () => void r.openLogin(),
              onLogoutVip: () => {
                r.logout().then(() => t("已退出腾讯视频 VIP 会话"));
              },
              onOpenSearch: () => {
                L(""), V(!0);
              },
              onRefresh: () => void w(m, !0),
              onOpenDetail: (p) => void E(p.cid, p),
              onResumeHistory: (p) => void rt(p),
              onClearHistory: () => {
                Vt(o.id), t("已清空腾讯视频观看历史");
              }
            }
          );
        }
      }
    ),
    /* @__PURE__ */ i(
      ui,
      {
        open: Z,
        initialQuery: I,
        onClose: () => V(!1),
        onSelectCard: (n) => void E(n.cid, n)
      }
    )
  ] });
}, fi = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yi
}, Symbol.toStringTag, { value: "Module" }));
export {
  gs as manifest
};
