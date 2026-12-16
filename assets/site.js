// Renders the pages from window.SITE (data.js). No framework, no build step.
(function () {
  "use strict";
  var S = window.SITE;
  var page = document.body.getAttribute("data-page");

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function ext(href, label, cls) {
    return '<a href="' + esc(href) + '" target="_blank" rel="noopener"' + (cls ? ' class="' + cls + '"' : "") + ">" + label + "</a>";
  }
  function fill(id, html) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  // ---------- Sidebar ----------
  function sidebar() {
    var p = S.profile;
    var nav = [["home", "index.html", "Home"], ["publications", "publications.html", "Publications"], ["teaching", "teaching.html", "Teaching"]]
      .map(function (n) {
        return '<a href="' + n[1] + '"' + (n[0] === page ? ' aria-current="page"' : "") + ">" + n[2] + "</a>";
      }).join("");
    return (
      '<div class="id">' +
        '<a href="index.html" tabindex="-1" aria-hidden="true"><img class="id__photo" src="' + esc(p.photo) + '" alt="" width="112" height="112"></a>' +
        "<div>" +
          '<p class="id__name"><a href="index.html">' + esc(p.name) + "</a></p>" +
          '<p class="id__role">' + esc(p.role) + "</p>" +
          '<p class="id__aff">' + esc(p.affiliation) + "</p>" +
        "</div>" +
      "</div>" +
      '<nav class="nav" aria-label="Main">' + nav + "</nav>" +
      '<div class="links">' + p.links.map(function (l) { return ext(l.url, esc(l.label)); }).join("") + "</div>"
    );
  }

  function footer() {
    var p = S.profile;
    return "<span>" + esc(p.name) + ", " + esc(p.affiliation) + "</span>" +
      '<span class="links">' + p.links.map(function (l) { return ext(l.url, esc(l.label)); }).join("") + "</span>";
  }

  // ---------- Publications ----------
  function boldMe(authors) {
    return esc(authors).split(esc(S.me)).join("<strong>" + esc(S.me) + "</strong>");
  }
  function mainLink(p) { return p.project || p.arxiv || p.doi || p.code || "#"; }

  function media(p) {
    var src = S.pubImageBase + p.img;
    var fit = p.fit === "contain" ? ' style="object-fit:contain"' : "";
    if (p.video) {
      return '<video muted loop playsinline preload="none" poster="' + esc(src) + '" data-src="' + esc(S.pubImageBase + p.video) + '" width="400" height="250"' + fit + "></video>";
    }
    return '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async" width="400" height="250"' + fit + ">";
  }

  function venue(p) {
    return '<b>' + esc(p.short) + (p.short === "Preprint" ? "" : " " + p.year) + "</b>" +
      (p.venue ? ", " + esc(p.venue) : "");
  }

  function pubLinks(p) {
    var out = [];
    if (p.arxiv) out.push(ext(p.arxiv, "arXiv"));
    if (p.doi) out.push(ext(p.doi, "DOI"));
    if (p.project) out.push(ext(p.project, "Project page"));
    if (p.code) out.push(ext(p.code, "Code"));
    return out.join("");
  }

  function pubItem(p, compact) {
    var href = esc(mainLink(p));
    return (
      '<li class="pub">' +
        '<a class="thumb" href="' + href + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">' + media(p) + "</a>" +
        "<div>" +
          '<h3 class="pub__title"><a href="' + href + '" target="_blank" rel="noopener">' + esc(p.title) + "</a></h3>" +
          (compact ? "" : '<p class="pub__authors">' + boldMe(p.authors) + "</p>") +
          '<p class="pub__venue">' + venue(p) + "</p>" +
          (compact ? "" : '<p class="pub__links">' + pubLinks(p) + "</p>") +
        "</div>" +
      "</li>"
    );
  }

  // ---------- Home ----------
  function home() {
    fill("headline", esc(S.headline));
    fill("bio", S.bio.map(function (t) { return "<p>" + t + "</p>"; }).join(""));
    fill("interests", "<strong>Research interests:</strong> " + S.researchAreas.map(function (a) { return "<span>" + esc(a) + "</span>"; }).join(", "));

    var v = S.venture;
    var vEl = document.getElementById("venture");
    if (vEl && v) {
      vEl.href = v.url;
      vEl.innerHTML =
        '<span class="card__logo"><img src="' + esc(v.logo) + '" alt="' + esc(v.name) + '" width="104" height="30"></span>' +
        "<span>" +
          '<span class="card__kicker">' + esc(v.role) + "</span>" +
          '<span class="card__title" style="display:block">' + esc(v.name) + "</span>" +
          '<span class="card__text" style="display:block">' + esc(v.desc) + "</span>" +
          '<span class="card__cta">' + esc(v.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")) + " ↗</span>" +
        "</span>";
    }

    fill("news", S.news.map(function (n) {
      var link = "";
      if (n.url) {
        var label = n.label || (/arxiv\.org/.test(n.url) ? "arXiv" : "Website");
        link = " " + ext(n.url, label + " ↗");
      }
      return '<li><span class="rows__date">' + esc(n.date) + '</span><span class="rows__body">' + n.text + link + "</span></li>";
    }).join(""));

    fill("recent", S.publications.slice(0, 5).map(function (p) { return pubItem(p, true); }).join(""));

    fill("path", S.timeline.map(function (t) {
      return '<li><span class="rows__date">' + esc(t.year) + "</span><span>" +
        '<span class="rows__title">' + esc(t.title) + "</span>" + (t.current ? '<span class="badge">Current</span>' : "") +
        '<span class="rows__sub" style="display:block">' + esc(t.place) + "</span></span></li>";
    }).join(""));

    var f = S.festival;
    var fEl = document.getElementById("festival");
    if (fEl && f) {
      fEl.href = f.url;
      fEl.innerHTML =
        "<span>" +
          '<img class="feature__img" src="' + esc(f.image) + '" alt="Mural “La Stella” at the Borgo Universo festival" loading="lazy" width="220" height="220">' +
          '<span class="feature__credit" style="display:block">' + esc(f.credit) + "</span>" +
        "</span>" +
        '<span class="feature__body">' +
          '<span class="feature__head"><img class="feature__logo" src="' + esc(f.logo) + '" alt="" width="44" height="44">' +
            "<span>" +
              '<span class="card__kicker" style="display:block">' + esc(f.role) + " in " + esc(f.location) + "</span>" +
              '<span class="card__title" style="display:block">' + esc(f.name) + "</span>" +
            "</span>" +
          "</span>" +
          '<span class="card__text" style="display:block">' + esc(f.desc) + "</span>" +
          '<span class="card__cta">borgouniverso.com ↗</span>' +
        "</span>";
    }
  }

  // ---------- Publications page ----------
  function publications() {
    var years = [], byYear = {};
    S.publications.forEach(function (p) {
      if (!byYear[p.year]) { byYear[p.year] = []; years.push(p.year); }
      byYear[p.year].push(p);
    });
    fill("pubs", years.map(function (y) {
      return '<section class="year" aria-labelledby="y' + y + '"><h2 class="year__title" id="y' + y + '">' + y + "</h2>" +
        '<ul class="pubs">' + byYear[y].map(function (p) { return pubItem(p, false); }).join("") + "</ul></section>";
    }).join(""));

    fill("other", (S.otherWork || []).map(function (w) {
      var title = w.url ? ext(w.url, esc(w.title)) : esc(w.title);
      return '<li><h3 class="pub__title">' + title + "</h3>" +
        '<p class="pub__authors">' + boldMe(w.authors) + "</p>" +
        '<p class="pub__venue">' + esc(w.venue) + (w.year ? ", " + w.year : "") + "</p></li>";
    }).join(""));
  }

  // ---------- Teaching page ----------
  function teaching() {
    fill("courses", S.teaching.map(function (c) {
      return '<li><span class="rows__date">' + esc(c.year) + "</span><span>" +
        '<span class="rows__title">' + ext(c.site, esc(c.title)) + "</span>" +
        (c.isNew ? '<span class="badge">New</span>' : "") +
        (c.term ? '<span class="badge badge--plain">' + esc(c.term) + "</span>" : "") +
        '<span class="rows__sub" style="display:block">' + esc(c.level) + "</span>" +
        '<span class="rows__sub" style="display:block">' + esc(c.role) + "</span></span></li>";
    }).join(""));
  }

  // ---------- Videos: play only while visible, never with reduced motion ----------
  function videos() {
    var vids = document.querySelectorAll("video[data-src]");
    if (!vids.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) {
          if (!v.src) v.src = v.getAttribute("data-src");
          var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { rootMargin: "100px" });
    vids.forEach(function (v) { io.observe(v); });
  }

  fill("sidebar", sidebar());
  fill("footer", footer());
  if (page === "home") home();
  if (page === "publications") publications();
  if (page === "teaching") teaching();
  videos();
})();
