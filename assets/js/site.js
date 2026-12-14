/* Navigation and the two real-data charts. Plain JavaScript, no libraries, no network. */
(function () {
  "use strict";

  // ---------- Navigation ----------
  var toggle = document.querySelector(".navtoggle");
  var links = document.getElementById("navlinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }
  if ("IntersectionObserver" in window && links) {
    var map = {};
    links.querySelectorAll('a[href^="#"]').forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          Object.keys(map).forEach(function (k) { map[k].removeAttribute("aria-current"); });
          map[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  // ---------- Old links ----------
  // Sections that moved from the home page to the technical documentation page.
  // Links to them from earlier versions (e.g. #architecture) still land on the right section.
  if (document.body.getAttribute("data-page") === "home") {
    var moved = { summary: 1, stack: 1, architecture: 1, outputs: 1, status: 1, reviews: 1 };
    var h = (location.hash || "").slice(1);
    if (moved[h]) { location.replace("technical.html#" + h); return; }
    // Renamed on the home page itself.
    if (h === "overview") history.replaceState(null, "", "#experience");
  }

  // ---------- Video walkthrough ----------
  // The section stays hidden until data-video-src names a video. An empty value shows nothing.
  var vs = document.getElementById("walkthrough");
  var vsrc = vs ? (vs.getAttribute("data-video-src") || "").trim() : "";
  if (vs && vsrc) {
    var slot = document.getElementById("video-slot");
    var title = vs.getAttribute("data-video-title") || "Video walkthrough";
    var media;
    if (/\.(mp4|webm)(\?|#|$)/i.test(vsrc)) {
      media = document.createElement("video");
      media.controls = true;
      media.preload = "metadata";
      media.src = vsrc;
    } else if (/^https:\/\/(www\.youtube-nocookie\.com|www\.youtube\.com|player\.vimeo\.com)\//i.test(vsrc)) {
      media = document.createElement("iframe");
      media.src = vsrc;
      media.allow = "encrypted-media; picture-in-picture; fullscreen";
      media.allowFullscreen = true;
      media.loading = "lazy";
      media.referrerPolicy = "strict-origin-when-cross-origin";
    }
    if (media && slot) {
      media.title = title;
      slot.appendChild(media);
      vs.hidden = false;
      document.querySelectorAll("[data-video-link]").forEach(function (a) { a.hidden = false; });
    }
  }

  // ---------- Data (from the project's records) ----------
  // Root attributes of every recorded full-gate junit file (49 runs). "cases" is the
  // number of test cases the run executed; the two runs that stopped at their first
  // failure executed fewer cases than the suite held.
  var GATES = [
    ["2026-09-27T08:08", 6027, 73, "73 failures in the first recorded gate run. The next run that day passed."],
    ["2026-09-27T10:51", 6029, 0], ["2026-09-27T13:51", 6029, 0], ["2026-09-27T18:03", 6029, 0],
    ["2026-09-28T09:47", 6041, 0], ["2026-09-28T12:17", 6042, 0], ["2026-09-28T17:35", 6079, 0],
    ["2026-09-29T07:34", 6083, 0], ["2026-09-29T09:22", 6083, 0], ["2026-09-29T17:27", 6083, 0],
    ["2026-09-30T18:22", 6120, 0], ["2026-10-01T07:49", 6175, 0], ["2026-10-01T20:19", 6195, 0],
    ["2026-10-02T17:43", 6206, 0], ["2026-10-03T15:46", 6390, 0], ["2026-10-04T07:27", 6399, 0],
    ["2026-10-15T09:19", 6401, 0], ["2026-10-15T14:57", 6401, 0], ["2026-10-16T19:38", 6403, 0],
    ["2026-10-17T15:24", 6410, 0], ["2026-10-18T10:40", 6422, 0], ["2026-10-18T17:40", 6541, 0],
    ["2026-10-19T13:14", 6544, 0], ["2026-10-20T08:49", 6576, 0], ["2026-10-20T18:56", 6577, 0],
    ["2026-10-21T14:54", 6578, 0],
    ["2026-10-24T10:51", 6687, 1, "1 failure. A re-run of the same change passed."],
    ["2026-10-24T14:05", 6687, 0], ["2026-10-24T18:47", 6694, 0], ["2026-10-25T06:05", 6708, 0],
    ["2026-10-26T08:16", 6776, 0], ["2026-10-26T13:37", 6792, 0], ["2026-10-27T10:52", 6792, 0],
    ["2026-10-28T06:55", 6797, 0], ["2026-10-29T09:22", 6816, 0], ["2026-10-29T16:32", 6818, 0],
    ["2026-10-30T20:36", 6893, 0], ["2026-11-01T09:14", 6920, 0], ["2026-11-01T19:45", 6925, 0],
    ["2026-11-09T07:04", 6933, 0], ["2026-11-10T19:43", 7011, 0], ["2026-11-23T09:48", 7089, 0],
    ["2026-11-27T10:33", 4578, 1, "Stopped at its first failure after 4,578 cases: the secret scanner flagged two fake tokens written inline in a test file."],
    ["2026-11-28T07:52", 7202, 0], ["2026-12-10T19:24", 7262, 0], ["2026-12-11T23:05", 7285, 0],
    ["2026-12-12T13:45", 5360, 1, "Stopped at its first failure after 5,360 cases: a clock-tick timing flake in an isolation test, then root-caused and fixed."],
    ["2026-12-12T21:07", 7289, 0], ["2026-12-14T02:29", 7386, 0]
  ];

  var WEEKS = [
    ["2026-08-10", 78, 0], ["2026-08-17", 25, 0], ["2026-08-24", 20, 0],
    ["2026-08-31", 8, 1], ["2026-09-07", 28, 1], ["2026-09-14", 14, 1], ["2026-09-21", 9, 1],
    ["2026-09-28", 11, 2], ["2026-10-05", 0, 2],
    ["2026-10-12", 6, 3], ["2026-10-19", 3, 3], ["2026-10-26", 7, 3], ["2026-11-02", 1, 3],
    ["2026-11-09", 2, 3], ["2026-11-16", 0, 3], ["2026-11-23", 2, 3], ["2026-11-30", 0, 3],
    ["2026-12-07", 3, 3], ["2026-12-14", 1, 3]
  ];
  var PHASES = ["Build: phases 0–6", "Phase 7 slice & hardening", "Paper studies", "Real-data readiness & VM work"];

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function parseLocal(s) { // "YYYY-MM-DDTHH:MM" or "YYYY-MM-DD", treated as a plain calendar value
    var d = s.split("T")[0].split("-"), t = (s.split("T")[1] || "00:00").split(":");
    return Date.UTC(+d[0], +d[1] - 1, +d[2], +t[0], +t[1]);
  }
  function fmtDay(ms) { var d = new Date(ms); return MONTHS[d.getUTCMonth()] + " " + d.getUTCDate(); }
  function fmtN(n) { return n.toLocaleString("en-US"); }

  var SVGNS = "http://www.w3.org/2000/svg";
  function el(name, attrs, parent) {
    var e = document.createElementNS(SVGNS, name);
    for (var k in attrs) { if (Object.prototype.hasOwnProperty.call(attrs, k)) e.setAttribute(k, attrs[k]); }
    if (parent) parent.appendChild(e);
    return e;
  }
  function text(parent, x, y, str, cls, anchor) {
    var t = el("text", { x: x, y: y, "class": cls || "lbl", "text-anchor": anchor || "start" }, parent);
    t.textContent = str;
    return t;
  }

  function makeTip(host) {
    var tip = document.createElement("div");
    tip.className = "chart-tip";
    tip.setAttribute("role", "status");
    host.appendChild(tip);
    return {
      show: function (html, x, y) {
        tip.innerHTML = html;
        tip.classList.add("show");
        var hw = host.clientWidth, tw = tip.offsetWidth;
        var left = Math.min(Math.max(x - tw / 2, 0), hw - tw);
        tip.style.left = left + "px";
        tip.style.top = Math.max(y - tip.offsetHeight - 12, 0) + "px";
      },
      hide: function () { tip.classList.remove("show"); }
    };
  }

  function bindHit(hit, ring, tip, html, cx, cy) {
    function on() { ring.classList.add("on"); tip.show(html, cx, cy); }
    function off() { ring.classList.remove("on"); tip.hide(); }
    hit.addEventListener("mouseenter", on);
    hit.addEventListener("mouseleave", off);
    hit.addEventListener("focus", on);
    hit.addEventListener("blur", off);
    hit.addEventListener("touchstart", on, { passive: true });
  }

  // ---------- Chart 1: gate history ----------
  function drawGates(host) {
    host.innerHTML = "";
    var W = Math.max(host.clientWidth, 300), H = W < 560 ? 250 : 290;
    var m = { l: W < 560 ? 44 : 56, r: W < 560 ? 44 : 60, t: 18, b: 34 };
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, role: "img",
      "aria-label": "Line chart of test cases per recorded gate run, rising from 6,029 on Sep 27 to 7,386 on Dec 14, 2026, with four failed runs marked." }, host);
    var tip = makeTip(host);
    var x0 = parseLocal("2026-09-25T00:00"), x1 = parseLocal("2026-12-16T00:00");
    var y0 = 5900, y1 = 7500;
    function X(ms) { return m.l + (ms - x0) / (x1 - x0) * (W - m.l - m.r); }
    function Y(v) { return m.t + (1 - (v - y0) / (y1 - y0)) * (H - m.t - m.b); }

    var grid = el("g", { "class": "grid" }, svg);
    [6000, 6500, 7000, 7500].forEach(function (v) {
      el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v) }, grid);
      text(svg, m.l - 8, Y(v) + 4, fmtN(v), "lbl", "end");
    });
    el("line", { "class": "base", x1: m.l, x2: W - m.r, y1: H - m.b, y2: H - m.b }, svg);
    ["2026-10-01", "2026-11-01", "2026-12-01"].forEach(function (d) {
      var ms = parseLocal(d);
      text(svg, X(ms), H - m.b + 18, fmtDay(ms), "lbl", "middle");
    });

    var pts = [], lastPass = null, fails = [];
    GATES.forEach(function (g) {
      var ms = parseLocal(g[0]);
      if (g[2] === 0) { pts.push({ ms: ms, v: g[1] }); lastPass = g[1]; }
      else { fails.push({ ms: ms, at: lastPass === null ? g[1] : lastPass, g: g }); }
    });
    var d = pts.map(function (p, i) { return (i ? "L" : "M") + X(p.ms).toFixed(1) + "," + Y(p.v).toFixed(1); }).join(" ");
    el("path", { d: d, fill: "none", stroke: "#257de0", "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);

    pts.forEach(function (p, i) {
      var cx = X(p.ms), cy = Y(p.v);
      el("circle", { cx: cx, cy: cy, r: 4, fill: "#257de0", stroke: "#fff", "stroke-width": 2 }, svg);
      var hit = el("circle", { cx: cx, cy: cy, r: 10, "class": "hit", tabindex: (i === 0 || i === pts.length - 1) ? 0 : -1,
        "aria-label": fmtDay(p.ms) + ", " + fmtN(p.v) + " cases, passed" }, svg);
      var ring = el("circle", { cx: cx, cy: cy, r: 8, "class": "focus-ring" }, svg);
      bindHit(hit, ring, tip, "<b>" + fmtDay(p.ms) + "</b>" + fmtN(p.v) + " cases · passed", cx, cy);
    });

    fails.forEach(function (f) {
      var cx = X(f.ms), cy = Y(f.at);
      var s = 5.5;
      el("circle", { cx: cx, cy: cy, r: 8, fill: "#fff" }, svg);
      el("path", { d: "M" + (cx - s) + "," + (cy - s) + " L" + (cx + s) + "," + (cy + s) + " M" + (cx + s) + "," + (cy - s) + " L" + (cx - s) + "," + (cy + s),
        stroke: "#dc3c3d", "stroke-width": 2.5, "stroke-linecap": "round" }, svg);
      var hit = el("circle", { cx: cx, cy: cy, r: 12, "class": "hit", tabindex: 0,
        "aria-label": fmtDay(f.ms) + ": failed run. " + f.g[3] }, svg);
      var ring = el("circle", { cx: cx, cy: cy, r: 10, "class": "focus-ring" }, svg);
      bindHit(hit, ring, tip, "<b>" + fmtDay(f.ms) + " · ✕ failed run</b>" + f.g[3], cx, cy);
    });

    var first = pts[0], last = pts[pts.length - 1];
    text(svg, X(first.ms) + 10, Y(first.v) + 18, fmtN(first.v), "lbl-strong", "start");
    text(svg, X(last.ms), Y(last.v) - 12, fmtN(last.v), "lbl-strong", "middle");
  }

  // ---------- Chart 2: commits per week ----------
  function drawCommits(host) {
    host.innerHTML = "";
    var W = Math.max(host.clientWidth, 300), narrow = W < 560, H = narrow ? 270 : 290;
    var m = { l: 36, r: 10, t: narrow ? 64 : 48, b: 34 };
    var svg = el("svg", { viewBox: "0 0 " + W + " " + H, width: W, height: H, role: "img",
      "aria-label": "Column chart of commits per week from Aug 10 to Dec 14, 2026. 78 commits in the first week, then declining as work shifted to verification." }, host);
    var tip = makeTip(host);
    var n = WEEKS.length, band = (W - m.l - m.r) / n, bw = Math.min(24, band * 0.62);
    var ymax = 80;
    function Y(v) { return m.t + (1 - v / ymax) * (H - m.t - m.b); }
    var grid = el("g", { "class": "grid" }, svg);
    [0, 20, 40, 60, 80].forEach(function (v) {
      if (v) el("line", { x1: m.l, x2: W - m.r, y1: Y(v), y2: Y(v) }, grid);
      text(svg, m.l - 6, Y(v) + 4, String(v), "lbl", "end");
    });

    // phase brackets
    var groups = {};
    WEEKS.forEach(function (w, i) { var p = w[2]; if (!groups[p]) groups[p] = [i, i]; groups[p][1] = i; });
    Object.keys(groups).forEach(function (p) {
      var a = m.l + groups[p][0] * band + 3, b = m.l + (groups[p][1] + 1) * band - 3;
      var row = narrow ? (p % 2) : 0, yb = (narrow ? 18 + row * 22 : 24);
      el("path", { d: "M" + a + "," + (yb + 6) + " L" + a + "," + yb + " L" + b + "," + yb + " L" + b + "," + (yb + 6), fill: "none", stroke: "#9aa4b2", "stroke-width": 1 }, svg);
      var label = narrow ? ["Build", "Hardening", "Paper", "Real-data & VM"][p] : PHASES[p];
      text(svg, (a + b) / 2, yb - 5, label, "lbl", "middle");
    });

    WEEKS.forEach(function (w, i) {
      var cx = m.l + i * band + band / 2, v = w[1];
      var y = Y(v), h = (H - m.b) - y;
      if (v > 0) {
        var r = Math.min(4, h / 2), x = cx - bw / 2, yb = H - m.b;
        el("path", { d: "M" + x + "," + yb + " L" + x + "," + (y + r) + " Q" + x + "," + y + " " + (x + r) + "," + y +
          " L" + (x + bw - r) + "," + y + " Q" + (x + bw) + "," + y + " " + (x + bw) + "," + (y + r) + " L" + (x + bw) + "," + yb + " Z",
          fill: "#257de0" }, svg);
      }
      var hit = el("rect", { x: m.l + i * band, y: m.t, width: band, height: H - m.t - m.b, "class": "hit", tabindex: i === 0 ? 0 : -1,
        "aria-label": "Week of " + fmtDay(parseLocal(w[0])) + ": " + v + " commits" }, svg);
      var ring = el("rect", { x: cx - bw / 2 - 3, y: Math.min(y, H - m.b - 6) - 3, width: bw + 6, height: Math.max(h, 6) + 6, rx: 5, "class": "focus-ring" }, svg);
      bindHit(hit, ring, tip, "<b>Week of " + fmtDay(parseLocal(w[0])) + "</b>" + v + " commit" + (v === 1 ? "" : "s") + " · " + PHASES[w[2]], cx, y);
    });
    el("line", { "class": "base", x1: m.l, x2: W - m.r, y1: H - m.b, y2: H - m.b }, svg);
    text(svg, m.l + band / 2 + bw / 2 + 4, Y(78) + 12, "78", "lbl-strong", "start");
    [0, 4, 8, 12, 16].forEach(function (i) {
      if (i < n) text(svg, m.l + i * band + band / 2, H - m.b + 18, fmtDay(parseLocal(WEEKS[i][0])), "lbl", "middle");
    });
  }

  // ---------- Table views ----------
  function fillTables() {
    var gt = document.querySelector("#gate-table tbody");
    if (gt) {
      GATES.forEach(function (g) {
        var tr = document.createElement("tr");
        var res = g[2] === 0 ? "Passed" : "Failed — " + g[3];
        tr.innerHTML = "<td>" + fmtDay(parseLocal(g[0])) + "</td><td class='num'>" + fmtN(g[1]) + "</td><td class='num'>" + g[2] + "</td><td>" + res + "</td>";
        gt.appendChild(tr);
      });
    }
    var ct = document.querySelector("#commit-table tbody");
    if (ct) {
      WEEKS.forEach(function (w) {
        var tr = document.createElement("tr");
        tr.innerHTML = "<td>" + fmtDay(parseLocal(w[0])) + "</td><td class='num'>" + w[1] + "</td><td>" + PHASES[w[2]] + "</td>";
        ct.appendChild(tr);
      });
    }
  }

  function drawAll() {
    var g = document.getElementById("gate-chart"); if (g) drawGates(g);
    var c = document.getElementById("commit-chart"); if (c) drawCommits(c);
  }
  fillTables();
  drawAll();

  // A link to a section (e.g. technical.html#architecture) lands on that section even though
  // the charts and tables above it are drawn after the page loads and change its height.
  function jumpToHash() {
    var id = (location.hash || "").slice(1);
    var t = id && document.getElementById(decodeURIComponent(id));
    if (!t) return;
    var root = document.documentElement, prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    t.scrollIntoView();
    root.style.scrollBehavior = prev;
  }
  if (location.hash.length > 1) {
    jumpToHash();
    var jumpedY = window.scrollY;
    window.addEventListener("load", function () {
      // Correct the position once more, but only if the reader hasn't scrolled since.
      if (window.scrollY === jumpedY) jumpToHash();
    });
  }

  var lastW = window.innerWidth, timer = null;
  window.addEventListener("resize", function () {
    if (window.innerWidth === lastW) return;
    lastW = window.innerWidth;
    clearTimeout(timer);
    timer = setTimeout(drawAll, 120);
  });
})();
