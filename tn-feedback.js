/* =====================================================================
   THINKNEST RATING AND FEEDBACK (the same file on every platform)
   Shows the ThinkNest bird carrying a "Give feedback" sign to signed-in parents and teachers,
   and asks once from their third day of use. Never shown to children: the
   database checks who is signed in. Answers appear on the Hub's Admin page
   "Customers and feedback".
   Set up on the page with: data-product, data-name, data-url, data-key,
   and if needed data-store (where the sign-in is kept), data-side="end", data-up.
   ===================================================================== */
(function(){
  "use strict";
  const me = document.currentScript; if(!me || window.TNFeedback) return; const o = me.dataset, U = o.url, K = o.key, P = o.product, N = o.name;
  const store = o.store || "sb-" + new URL(U).hostname.split(".")[0] + "-auth-token";
  const T = {
    en: { b: "Give feedback", t: `How do you like ${N}?`, p: "It takes a minute, and it helps us make it better.", s: "Your rating", l: "What do you like about it?", i: "What could be better?", w: "I am a", wp: "Parent", wt: "Teacher", sh: `Yes, ThinkNest may share what I like about ${N} on its websites and social media.`, sp: "Leave this empty to keep your feedback private.", n: "Name to show", nh: "For example: Sara, mum of two. Leave empty to show no name. Please don't include a child's name.", go: "Send", no: "Not now", e1: "Please choose a number of stars.", e2: "That didn't send. Please try again in a moment.", e3: "Please choose parent or teacher.", e4: "You have sent a few messages today. Please try again tomorrow.", ok: "Thank you!", op: "We read every message.", oc: "If you change your mind about sharing, email info@thinknesthub.com and we'll take it down.", c: "Close", st: n => `${n} ${n === 1 ? "star" : "stars"}` },
    ar: { b: "شاركنا رأيك", t: `ما رأيك في ${N}؟`, p: "لن يستغرق الأمر سوى دقيقة، ويساعدنا على التحسين.", s: "تقييمك", l: "ما الذي يعجبك فيه؟", i: "ما الذي يمكن تحسينه؟", w: "أنا", wp: "وليّ أمر", wt: "معلّم", sh: `نعم، يمكن لـ ThinkNest نشر ما أعجبني في ${N} على مواقعه ووسائل التواصل الاجتماعي.`, sp: "اترك هذا المربّع فارغًا ليبقى رأيك خاصًّا.", n: "الاسم الذي يظهر", nh: "مثلًا: سارة، أم لطفلين. اتركه فارغًا كي لا يظهر أي اسم. يرجى عدم كتابة اسم أي طفل.", go: "إرسال", no: "ليس الآن", e1: "يرجى اختيار عدد النجوم.", e2: "لم يُرسل. يرجى المحاولة بعد قليل.", e3: "يرجى اختيار وليّ أمر أو معلّم.", e4: "أرسلت عدة رسائل اليوم. يرجى المحاولة غدًا.", ok: "شكرًا لك!", op: "نقرأ كل رسالة.", oc: "إذا غيّرت رأيك بشأن النشر، راسلنا على info@thinknesthub.com وسنزيله.", c: "إغلاق", st: n => n === 1 ? "نجمة واحدة" : n === 2 ? "نجمتان" : `${n} نجوم` }
  };
  const ar = () => document.documentElement.lang === "ar", X = () => T[ar() ? "ar" : "en"], LS = (k, v) => { try{ return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); }catch(e){ return null; } };
  const session = () => { try{ const s = JSON.parse(LS(store) || "null"), u = s && s.user; return s && s.access_token && u && !u.is_anonymous ? s : null; }catch(e){ return null; } };
  async function rpc(fn, body){ const s = session(); if(!s) return null; try{ const r = await fetch(`${U}/rest/v1/rpc/${fn}`, { method: "POST", headers: { apikey: K, Authorization: "Bearer " + s.access_token, "Content-Type": "application/json" }, body: JSON.stringify(body) }); return r.ok ? await r.json() : null; }catch(e){ return null; } }
  /* ---- the ThinkNest bird carrying the feedback sign (her own artwork: tn-bird-*.webp, beside this file) ---- */
  const HERE = (document.currentScript || {}).src || location.href;
  const signCss = `.tnsign{display:block;position:relative;width:210px;pointer-events:none;transform-origin:55% 20%}.tnsign.big{width:224px}
  .tnsign img{display:block;width:100%;height:auto;max-width:none;margin:0;padding:0;border:0;border-radius:0;background:none;box-shadow:none;pointer-events:auto;clip-path:polygon(0 30%,19% 30%,38% 18%,38% 0,82% 0,100% 38%,100% 100%,0 100%)}
  button:focus-visible>.tnsign{outline:3px solid #1670B5;outline-offset:3px;border-radius:14px}
  @media(max-width:600px){.tnsign{width:158px}.tnsign.big{width:176px}}
  @media(prefers-reduced-motion:no-preference){.tnsign.fly{animation:tnsFly 2.4s cubic-bezier(.3,.6,.35,1) both}.tnsign.fly.rt{animation-name:tnsFlyR}.tnsign.fly img{animation:tnsSwing .8s ease-in-out 3}
  button:hover>.tnsign img,button:focus-visible>.tnsign img{animation:tnsSwing .8s ease-in-out 2}}
  .tnsign img{transform-origin:55% 25%}
  @keyframes tnsFly{0%{transform:translate(-280px,-150px)}55%{transform:translate(-40px,-46px)}80%{transform:translate(0,-10px)}100%{transform:none}}
  @keyframes tnsFlyR{0%{transform:translate(280px,-150px)}55%{transform:translate(44px,-46px)}80%{transform:translate(0,-10px)}100%{transform:none}}
  @keyframes tnsSwing{0%,100%{transform:none}30%{transform:rotate(3deg)}70%{transform:rotate(-3deg)}}`;
  document.addEventListener("animationend", e => { if(/^tnsFly/.test(e.animationName)) e.target.classList.remove("fly"); });
  const SIGNS = { feedback: ["tn-bird-give-feedback.webp?v=2", "Give feedback", 520, 323], rate: ["tn-bird-rate-us.webp?v=2", "Rate us and give feedback", 520, 336], ar: ["tn-bird-arabic.webp?v=2", "قيّم تجربتك وشاركنا رأيك", 520, 336] };
  /* which: feedback, rate or ar. It flies in once per visit */
  function birdSign(which, right){
    let first = false; try{ first = !sessionStorage.getItem("tn-bird-in"); sessionStorage.setItem("tn-bird-in", "1"); }catch(e){}
    const [f, words, w, h] = SIGNS[which];
    return `<span class="tnsign${which === "feedback" ? "" : " big"}${first ? " fly" : ""}${right ? " rt" : ""}"><img src="${new URL(f, HERE).href}" width="${w}" height="${h}" alt="${words}" draggable="false"></span>`;
  }
  const css = document.createElement("style");
  css.textContent = `${signCss}
  #tnfb-b{all:unset;box-sizing:border-box;cursor:pointer;pointer-events:none;position:fixed;inset-inline-${o.side === "end" ? "end" : "start"}:16px;bottom:${+o.up || 16}px;z-index:45}
  #tnfb{position:fixed;inset:0;z-index:99990;background:rgba(10,31,77,.45);display:flex;align-items:center;justify-content:center;padding:16px;font:500 16px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif;color:#0A1F4D}
  #tnfb *{box-sizing:border-box;font-family:inherit;letter-spacing:0;text-transform:none}#tnfb .x{background:#fff;border-radius:20px;width:100%;max-width:500px;max-height:92vh;overflow:auto;padding:22px;text-align:start}
  #tnfb h2{font-size:22px;line-height:1.25;font-weight:700;margin:0 0 4px;color:#0B2A5B}#tnfb p{margin:0 0 8px;color:#4F5C70;font-size:15px}#tnfb .l{display:block;font-weight:700;font-size:15px;margin:14px 0 6px;color:#0B2A5B}
  #tnfb textarea,#tnfb input[type=text]{width:100%;border:1.5px solid #C9DCEE;border-radius:12px;padding:10px 12px;font-size:16px;color:#0A1F4D;background:#fff;margin:0;min-height:0;height:auto}
  #tnfb .s{display:flex;gap:2px}#tnfb .s button{all:unset;cursor:pointer;width:46px;height:46px;font-size:36px;line-height:46px;text-align:center;color:#C6D0DC;border-radius:10px}#tnfb .s button.on{color:#FBB800}#tnfb button:focus-visible,#tnfb input:focus-visible,#tnfb textarea:focus-visible{outline:3px solid #1670B5;outline-offset:2px}
  #tnfb label.k{display:flex;gap:10px;align-items:flex-start;font-weight:600;font-size:15px;margin:12px 0 0;cursor:pointer;color:#0A1F4D}#tnfb label.k input{width:19px;height:19px;margin:2px 0 0;flex:none;min-height:0;padding:0}#tnfb .g{background:#F3F8FE;border:1px solid #D6E7F5;border-radius:14px;padding:2px 14px 14px;margin-top:14px}#tnfb small{color:#4F5C70;font-size:13.5px;font-weight:500}
  #tnfb .r{display:flex;gap:10px;margin-top:16px;align-items:center}#tnfb .r button{border:0;border-radius:12px;padding:11px 18px;min-height:44px;font-size:16px;font-weight:700;cursor:pointer;background:none;color:#1670B5}#tnfb .r .m{background:#0B2A5B;color:#fff}#tnfb .r .m:disabled{opacity:.6}#tnfb .e{color:#A2402F;font-weight:700;margin-top:10px}
  @media print{#tnfb,#tnfb-b{display:none!important}}`;
  document.head.appendChild(css);
  const later = d => LS("tnfb-later-" + P, String(Date.now() + d * 864e5)), snoozed = () => +(LS("tnfb-later-" + P) || 0) > Date.now();
  let state = null;
  function open(){
    if(document.getElementById("tnfb") || !state) return; const t = X(), was = document.activeElement, d = document.createElement("div"); let n = 0; d.id = "tnfb";
    d.innerHTML = `<div class="x" role="dialog" aria-modal="true" aria-labelledby="tnfbT" dir="${ar() ? "rtl" : "ltr"}"><h2 id="tnfbT">${t.t}</h2><p>${t.p}</p><span class="l">${t.s}</span><div class="s">${[1, 2, 3, 4, 5].map(i => `<button type="button" data-n="${i}" aria-label="${t.st(i)}" aria-pressed="false">★</button>`).join("")}</div>
      ${state.pick ? `<span class="l">${t.w}</span><div style="display:flex;gap:22px"><label class="k" style="margin:0"><input type="radio" name="tnfbW" value="parent">${t.wp}</label><label class="k" style="margin:0"><input type="radio" name="tnfbW" value="teacher">${t.wt}</label></div>` : ""}
      <label class="l" for="tnfbL">${t.l}</label><textarea id="tnfbL" rows="3" maxlength="800"></textarea><label class="l" for="tnfbI">${t.i}</label><textarea id="tnfbI" rows="2" maxlength="800"></textarea>
      <div class="g"><label class="k"><input type="checkbox" id="tnfbS"><span>${t.sh}<br><small>${t.sp}</small></span></label><div id="tnfbN" hidden><label class="l" for="tnfbM">${t.n}</label><input type="text" id="tnfbM" maxlength="60"><small>${t.nh}</small></div></div>
      <div class="e" role="alert"></div><div class="r"><button type="button" class="m">${t.go}</button><button type="button" class="c">${t.no}</button></div></div>`;
    const q = s => d.querySelector(s), key = e => { if(e.key === "Escape"){ e.stopPropagation(); shut(); } else if(e.key === "Tab"){ const F = [...d.querySelectorAll("button,input,textarea")].filter(x => x.offsetParent), a = F[0], z = F[F.length - 1]; if(e.shiftKey && document.activeElement === a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey && document.activeElement === z){ e.preventDefault(); a.focus(); } } };
    function shut(){ later(14); d.remove(); document.removeEventListener("keydown", key, true); try{ was && was.focus(); }catch(e){} }
    document.addEventListener("keydown", key, true); document.body.appendChild(d); const err = q(".e");
    d.querySelectorAll(".s button").forEach(b => b.onclick = () => { n = +b.dataset.n; d.querySelectorAll(".s button").forEach(y => { y.classList.toggle("on", +y.dataset.n <= n); y.setAttribute("aria-pressed", +y.dataset.n === n); }); err.textContent = ""; });
    q("#tnfbS").onchange = () => { q("#tnfbN").hidden = !q("#tnfbS").checked; }; q(".c").onclick = shut;
    q(".m").onclick = async () => { const w = q("input[name=tnfbW]:checked"); if(!n){ err.textContent = t.e1; return; } if(state.pick && !w){ err.textContent = t.e3; return; } err.textContent = ""; q(".m").disabled = true;
      const share = q("#tnfbS").checked && !!q("#tnfbL").value.trim(), r = await rpc("fb_send", { p_product: P, p: { stars: n, who: w ? w.value : null, liked: q("#tnfbL").value, improve: q("#tnfbI").value, share_ok: share, show_name: q("#tnfbM").value } });
      if(!r || !r.ok){ q(".m").disabled = false; err.textContent = r && r.error === "later" ? t.e4 : t.e2; return; }
      q(".x").innerHTML = `<h2>${t.ok}</h2><p>${t.op}</p>${share ? `<p>${t.oc}</p>` : ""}<div class="r"><button type="button" class="m">${t.c}</button></div>`; q(".m").onclick = shut; q(".m").focus(); };
    q(".s button").focus();
  }
  function button(){ let b = document.getElementById("tnfb-b"); if(!b){ b = document.createElement("button"); b.id = "tnfb-b"; b.type = "button"; b.onclick = open; document.body.appendChild(b); } if(b.dataset.l !== X().b){ b.innerHTML = birdSign(ar() ? "ar" : "feedback", (o.side === "end") !== (getComputedStyle(document.documentElement).direction === "rtl")); b.dataset.l = X().b; } }
  /* asks once, and waits if someone is typing or another box is open */
  function ask(){ if(snoozed() || !state || !state.ask) return; const a = document.activeElement; if(document.hidden || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) || a && a.isContentEditable || document.querySelector("dialog[open],[aria-modal=true]")) return void setTimeout(ask, 30000); state.ask = false; open(); }
  let who = null;
  async function check(){ const s = session(), id = s ? s.user.id : null; if(id === who){ if(state) button(); return; } who = id; state = null; const b = document.getElementById("tnfb-b"); if(b) b.remove(); if(!id) return;
    const r = await rpc("fb_state", { p_product: P }); if(who !== id) return; if(!r){ who = null; fails++; return; } if(!r.adult) return; state = r; button(); setTimeout(ask, 25000); }
  let fails = 0; const go = () => { if(fails < 4) check(); }; go(); setInterval(go, 4000);
  window.TNFeedback = { open };
})();
