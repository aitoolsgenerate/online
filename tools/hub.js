/* AI Tools Hub renderer. Reads window.AI_TOOLS (tools/registry.js) and builds the page. */
(function () {
  "use strict";

  var TOOLS = Array.isArray(window.AI_TOOLS) ? window.AI_TOOLS : [];
  var LOAD_TIMEOUT_MS = 20000;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "class") node.className = attrs[k];
      else if (k === "text") node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function link(cls, text, href, external) {
    var a = el("a", { class: cls, href: href, text: text });
    if (external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }

  function logoFor(tool, size) {
    var img = el("img", {
      src: tool.logo || "images/tools/placeholder.svg",
      alt: tool.name + " logo",
      width: String(size), height: String(size), loading: "lazy"
    });
    img.addEventListener("error", function () {
      if (img.getAttribute("data-fallback")) return;
      img.setAttribute("data-fallback", "1");
      img.src = "images/tools/placeholder.svg";
    });
    return img;
  }

  var live = TOOLS.filter(function (t) { return t && t.status === "live" && t.url; });
  var soon = TOOLS.filter(function (t) { return t && t.status === "soon"; });
  var embeddable = live.filter(function (t) { return t.embed; });

  /* ---------- counts in the hero ---------- */
  var counts = document.getElementById("hub-counts");
  if (counts) {
    counts.textContent = live.length + (live.length === 1 ? " live tool" : " live tools") +
      (soon.length ? " · " + soon.length + " coming soon" : "");
  }

  /* ---------- Available now: cards ---------- */
  var liveGrid = document.getElementById("live-grid");
  if (liveGrid) {
    if (live.length === 1) liveGrid.classList.add("single");
    live.forEach(function (tool) {
      var actions = [link("btn gold sm", "Open Tool →", tool.url, true)];
      if (tool.embed && embeddable.length > 1) {
        var b = el("button", { class: "btn ghost sm", type: "button", text: "Preview here" });
        b.addEventListener("click", function () { selectTool(tool.id, true); });
        actions.push(b);
      }
      if (tool.github) actions.push(link("btn ghost sm", "GitHub", tool.github, true));

      liveGrid.appendChild(el("article", { class: "tool-card", id: "card-" + tool.id }, [
        el("div", { class: "tool-top" }, [
          el("div", { class: "tool-logo" }, [logoFor(tool, 64)]),
          el("div", { class: "tool-head" }, [
            el("span", { class: "cat", text: tool.category || "AI Tool" }),
            el("h3", { text: tool.name }),
            el("span", { class: "pill live", text: "Live" })
          ])
        ]),
        el("p", { class: "tool-desc", text: tool.description || "" }),
        (tool.tags && tool.tags.length) ? el("ul", { class: "tags" }, tool.tags.map(function (t) { return el("li", { text: t }); })) : null,
        el("div", { class: "tool-actions" }, actions)
      ]));
    });
    if (!live.length) {
      liveGrid.appendChild(el("p", { class: "empty", text: "No tools are live yet. Check back soon." }));
    }
  }

  /* ---------- Coming soon ---------- */
  var soonGrid = document.getElementById("soon-grid");
  var soonSection = document.getElementById("soon-section");
  if (soonGrid) {
    soon.forEach(function (tool) {
      soonGrid.appendChild(el("article", { class: "soon-card" }, [
        el("div", { class: "tool-logo sm" }, [logoFor(tool, 44)]),
        el("div", { class: "soon-body" }, [
          el("span", { class: "cat", text: tool.category || "AI Tool" }),
          el("h3", { text: tool.name }),
          el("p", { text: tool.description || "" }),
          el("span", { class: "pill soon", text: "Coming soon" })
        ])
      ]));
    });
  }
  if (soonSection && !soon.length) soonSection.hidden = true;

  /* ---------- Live workspace (iframe) ---------- */
  var stage = document.getElementById("stage");
  if (!stage) return;
  if (!embeddable.length) { var ws = document.getElementById("workspace"); if (ws) ws.hidden = true; return; }

  var frameBox = document.getElementById("frame-box");
  var loader = document.getElementById("frame-loader");
  var errorBox = document.getElementById("frame-error");
  var stageLogo = document.getElementById("stage-logo");
  var stageName = document.getElementById("stage-name");
  var stageNote = document.getElementById("stage-note");
  var openFull = document.getElementById("open-full");
  var reloadBtn = document.getElementById("reload");
  var retryBtn = document.getElementById("retry");
  var errorOpen = document.getElementById("error-open");
  var fsBtn = document.getElementById("fullscreen");
  var tabs = document.getElementById("stage-tabs");

  var current = null, iframe = null, timer = null, started = false, token = 0;

  function setState(state) {            /* "loading" | "ready" | "error" */
    frameBox.setAttribute("data-state", state);
    loader.hidden = state !== "loading";
    errorBox.hidden = state !== "error";
    if (iframe) iframe.style.visibility = state === "ready" ? "visible" : "hidden";
  }

  function loadFrame() {
    if (!current) return;
    var my = ++token;
    clearTimeout(timer);
    setState("loading");

    if (iframe && iframe.parentNode) iframe.parentNode.removeChild(iframe);
    iframe = el("iframe", {
      title: current.name + " (embedded preview)",
      allow: "fullscreen; clipboard-write",
      referrerpolicy: "strict-origin-when-cross-origin"
    });
    iframe.setAttribute("allowfullscreen", "");
    var failed = false;
    iframe.addEventListener("load", function () {
      /* A browser error page also fires "load", so ignore it once the probe has failed. */
      if (my !== token || failed) return;
      clearTimeout(timer);
      setState("ready");
    });
    frameBox.insertBefore(iframe, loader);
    iframe.style.visibility = "hidden";

    /* A cross-origin iframe never reports HTTP errors, so we also probe the URL:
       a network failure or a 20 second stall shows the friendly fallback. */
    var fail = function () { if (my === token) { failed = true; clearTimeout(timer); setState("error"); } };
    timer = setTimeout(fail, LOAD_TIMEOUT_MS);
    if (window.fetch) {
      fetch(current.url, { mode: "no-cors", cache: "no-store" }).catch(fail);
    }
    if (navigator.onLine === false) fail();
    iframe.src = current.url;
  }

  function selectTool(id, scroll) {
    var tool = embeddable.filter(function (t) { return t.id === id; })[0] || embeddable[0];
    current = tool;
    stageLogo.src = tool.logo || "images/tools/placeholder.svg";
    stageLogo.alt = tool.name + " logo";
    stageName.textContent = tool.name;
    stageNote.textContent = tool.note || "";
    stageNote.hidden = !tool.note;
    openFull.href = tool.url;
    errorOpen.href = tool.url;
    if (tabs) {
      Array.prototype.forEach.call(tabs.children, function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-id") === tool.id));
      });
    }
    loadFrame();
    started = true;
    if (scroll) stage.scrollIntoView({ behavior: "smooth", block: "start" });
    try { history.replaceState(null, "", "#" + tool.id); } catch (e) { /* file:// */ }
  }

  if (tabs && embeddable.length > 1) {
    embeddable.forEach(function (t) {
      var b = el("button", { type: "button", class: "tab", text: t.name, "aria-pressed": "false" });
      b.setAttribute("data-id", t.id);
      b.addEventListener("click", function () { selectTool(t.id, false); });
      tabs.appendChild(b);
    });
    tabs.hidden = false;
  }

  reloadBtn.addEventListener("click", loadFrame);
  retryBtn.addEventListener("click", loadFrame);
  window.addEventListener("online", function () { if (frameBox.getAttribute("data-state") === "error") loadFrame(); });
  if (fsBtn) {
    if (!frameBox.requestFullscreen) fsBtn.hidden = true;
    else fsBtn.addEventListener("click", function () { frameBox.requestFullscreen().catch(function () {}); });
  }

  /* Load the iframe when the workspace is close to the screen, so the page itself stays fast. */
  var wanted = (location.hash || "").replace("#", "");
  var initial = embeddable.filter(function (t) { return t.id === wanted; })[0] || embeddable[0];
  var begin = function () { if (!started) selectTool(initial.id, false); };
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); begin(); }
    }, { rootMargin: "400px 0px" });
    io.observe(stage);
    selectToolLabelOnly(initial);
  } else {
    begin();
  }

  /* Fill in the header (name, logo, buttons) immediately, before the iframe starts loading. */
  function selectToolLabelOnly(tool) {
    stageLogo.src = tool.logo || "images/tools/placeholder.svg";
    stageLogo.alt = tool.name + " logo";
    stageName.textContent = tool.name;
    stageNote.textContent = tool.note || "";
    stageNote.hidden = !tool.note;
    openFull.href = tool.url;
    errorOpen.href = tool.url;
    setState("loading");
    if (wanted && wanted === tool.id) { begin(); }
  }
})();
