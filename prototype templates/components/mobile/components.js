/* =====================================================================
   FUBO MOBILE COMPONENTS -- behavior (prefix fm-)
   Minimal JS, only where behavior is needed:
     fmTabbar   tab bar: click re-renders the item (outline -> filled icon variant)
     fmSheet    bottom sheet: drag by grabber/body, snap open/closed, scrim tap
     fmRails    carousel rails: mouse drag + inertia + rebound (touch = native scroll + scroll-snap)
     toggles    favorite star, switch, filter chip, radio, tab
   Icons come from the sprite (icons.svg inlined in the page): ids fm-i-<name>, fm-n-<name>-on|off.
   Mobile has no hover: pressed states are :active or .is-pressed.
   ===================================================================== */
(function () {
  "use strict";

  function icon(id, cls) {
    return '<svg class="fm-ic ' + (cls || "") + '" aria-hidden="true"><use href="#' + id + '"/></svg>';
  }

  /* ---------- TAB BAR ---------------------------------------------------
     <nav class="fm-tabbar" data-fm-tabbar='[{"id":"home","label":"Home","icon":"home"},...]' data-active="home">
     Click re-renders the whole bar: the selected item takes the filled glyph (fm-n-<icon>-on),
     the others the outline glyph (fm-n-<icon>-off). Emits "fm:tab" with {id}. */
  function renderTabbar(el, tabs, active) {
    el.innerHTML = tabs.map(function (t) {
      var on = t.id === active;
      return '<button type="button" class="fm-tabbar__item' + (on ? " is-selected" : "") + '" data-id="' + t.id + '"' +
        (on ? ' aria-current="page"' : "") + ">" + icon("fm-n-" + t.icon + (on ? "-on" : "-off")) +
        "<span>" + t.label + "</span></button>";
    }).join("");
  }
  function fmTabbar(root) {
    (root || document).querySelectorAll("[data-fm-tabbar]").forEach(function (el) {
      var tabs = JSON.parse(el.getAttribute("data-fm-tabbar"));
      var active = el.getAttribute("data-active") || tabs[0].id;
      renderTabbar(el, tabs, active);
      el.addEventListener("click", function (e) {
        var b = e.target.closest(".fm-tabbar__item");
        if (!b || b.dataset.id === active) return;
        active = b.dataset.id;
        el.setAttribute("data-active", active);
        renderTabbar(el, tabs, active);
        el.dispatchEvent(new CustomEvent("fm:tab", { bubbles: true, detail: { id: active } }));
      });
    });
  }

  /* ---------- BOTTOM SHEET ---------------------------------------------
     <div class="fm-sheet-host" data-fm-sheet> <div class="fm-scrim"></div> <div class="fm-sheet">...</div> </div>
     Drag down from the grabber or from the sheet body (when not scrolled). Release past 30% of the
     height or with a downward flick (> .6 px/ms) closes; otherwise it springs back.
     Dragging up beyond the rest position is resisted (rubber band). API: el.fmSheet.open()/close(). */
  function fmSheet(root) {
    (root || document).querySelectorAll("[data-fm-sheet]").forEach(function (host) {
      var sheet = host.querySelector(".fm-sheet");
      var y0 = 0, dy = 0, drag = false, t0 = 0, h = 0;
      function open() { host.classList.remove("is-closed"); sheet.style.transform = ""; }
      function close() { host.classList.add("is-closed"); sheet.style.transform = ""; host.dispatchEvent(new CustomEvent("fm:sheet-close", { bubbles: true })); }
      host.fmSheet = { open: open, close: close };
      sheet.addEventListener("pointerdown", function (e) {
        if (e.target.closest("button, a, input, textarea, select")) return;
        var scroller = e.target.closest(".fm-sheet__scroll");
        if (scroller && scroller.scrollTop > 0) return;
        drag = true; y0 = e.clientY; dy = 0; t0 = e.timeStamp; h = sheet.offsetHeight;
        sheet.classList.add("is-dragging");
        try { sheet.setPointerCapture(e.pointerId); } catch (err) {}
      });
      sheet.addEventListener("pointermove", function (e) {
        if (!drag) return;
        dy = e.clientY - y0;
        var y = dy > 0 ? dy : -Math.pow(-dy, .7) * 1.2;       /* rubber band upward */
        sheet.style.transform = "translateY(" + y.toFixed(1) + "px)";
      });
      function end(e) {
        if (!drag) return;
        drag = false; sheet.classList.remove("is-dragging");
        var v = dy / Math.max(1, e.timeStamp - t0);            /* px/ms */
        if (dy > h * 0.3 || v > 0.6) close(); else sheet.style.transform = "";
      }
      sheet.addEventListener("pointerup", end);
      sheet.addEventListener("pointercancel", end);
      var scrim = host.querySelector(".fm-scrim");
      if (scrim) scrim.addEventListener("click", close);
      host.querySelectorAll("[data-fm-sheet-close]").forEach(function (b) { b.addEventListener("click", close); });
      document.querySelectorAll('[data-fm-sheet-open="' + (host.id || "") + '"]').forEach(function (b) { b.addEventListener("click", open); });
    });
  }

  /* ---------- RAILS (carousel gesture, from MOBILE.md / fubo-home-mobile.html) ----------
     Mouse only: drag with gain, inertia, and an iOS-style rebound at both ends (translateX, because
     scrollLeft is clamped). Touch uses native overflow-x scrolling + CSS scroll-snap: no JS, so the
     browser keeps its own inertia. A click that ends a drag never opens a card. The wheel is NOT
     hijacked: vertical page scroll always works. Tunables: GAIN, FRICTION, INERTIA_MIN, V_MAX. */
  function fmRails(root) {
    (root || document).querySelectorAll(".fm-rail").forEach(function (el) {
      var GAIN = 1.45, FRICTION = 0.88, INERTIA_MIN = 0.5, V_MAX = 2.2;
      var active = false, x0 = 0, y0 = 0, l0 = 0, moved = false, vx = 0, prevT = 0, prevX = 0, gliding = 0;
      el.addEventListener("pointerdown", function (e) {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        active = true; moved = false; x0 = e.clientX; y0 = e.clientY; l0 = el.scrollLeft;
        if (gliding) { cancelAnimationFrame(gliding); gliding = 0; }
        vx = 0; prevT = e.timeStamp; prevX = e.clientX;
      });
      el.addEventListener("pointermove", function (e) {
        if (!active) return;
        var d = e.clientX - x0, dv = e.clientY - y0;
        if (!moved && Math.abs(d) > 3 && Math.abs(d) > Math.abs(dv)) {
          moved = true; el.classList.add("drag");
          try { el.setPointerCapture(e.pointerId); } catch (err) {}   /* capture only once the drag starts: keeps clicks working */
        }
        if (moved) {
          var remaining = el.scrollWidth - el.clientWidth;
          var against = (d > 0 && el.scrollLeft <= 0) ? d : (d < 0 && el.scrollLeft >= remaining - 1) ? d : 0;
          if (against) {
            var over = Math.sign(against) * Math.min(84, Math.pow(Math.abs(against), .62) * 3.4);
            el.classList.remove("rebound"); el.style.transform = "translateX(" + over.toFixed(1) + "px)";
          } else if (el.style.transform && el.style.transform !== "translateX(0px)") {
            el.style.transform = "translateX(0px)";
          }
          el.scrollLeft = l0 - d * GAIN;
          var dt = e.timeStamp - prevT;
          if (dt > 0) { vx = vx * .7 + ((e.clientX - prevX) / dt * GAIN) * .3; prevT = e.timeStamp; prevX = e.clientX; }
          e.preventDefault();
        }
      });
      function release() {
        if (!el.style.transform || el.style.transform === "translateX(0px)") return;
        el.classList.add("rebound"); el.style.transform = "translateX(0px)";
        setTimeout(function () { el.classList.remove("rebound"); }, 660);
      }
      function launch() {
        var v = Math.max(-V_MAX, Math.min(V_MAX, vx));
        (function step() {
          el.scrollLeft -= v * 16; v *= FRICTION;
          if (el.scrollLeft <= 0 || el.scrollLeft >= el.scrollWidth - el.clientWidth - 1) {
            var over = Math.sign(v) * Math.min(64, Math.abs(v) * 18);
            if (Math.abs(over) > 2) { el.classList.remove("rebound"); el.style.transform = "translateX(" + (-over).toFixed(1) + "px)"; requestAnimationFrame(release); }
            gliding = 0; return;
          }
          gliding = Math.abs(v) > .02 ? requestAnimationFrame(step) : 0;
        })();
      }
      function end(e) {
        if (!active) return;
        active = false; el.classList.remove("drag");
        if (e && e.pointerId != null) { try { el.releasePointerCapture(e.pointerId); } catch (err) {} }
        var pulling = !!el.style.transform && el.style.transform !== "translateX(0px)";
        release();
        if (!pulling && moved && Math.abs(vx) > INERTIA_MIN) launch();
      }
      el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end); el.addEventListener("lostpointercapture", end);
      el.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
      el.addEventListener("dragstart", function (e) { e.preventDefault(); });
    });
  }

  /* ---------- SIMPLE TOGGLES (delegated) ---------- */
  function fmToggles() {
    document.addEventListener("click", function (e) {
      var t;
      if ((t = e.target.closest(".fm-fav-toggle"))) { t.classList.toggle("is-on"); t.setAttribute("aria-pressed", t.classList.contains("is-on")); return; }
      if ((t = e.target.closest(".fm-switch"))) { t.classList.toggle("is-on"); t.setAttribute("aria-checked", t.classList.contains("is-on")); return; }
      if ((t = e.target.closest("[data-fm-chips='filter'] .fm-chip"))) { toggleChip(t); return; }
      if ((t = e.target.closest(".fm-radio")) && !t.classList.contains("is-disabled")) {
        var g = t.closest(".fm-radio-group");
        if (g) g.querySelectorAll(".fm-radio").forEach(function (r) { r.classList.remove("is-selected"); });
        t.classList.add("is-selected"); return;
      }
      if ((t = e.target.closest("[data-fm-tabs] .fm-tab"))) {
        t.closest("[data-fm-tabs]").querySelectorAll(".fm-tab").forEach(function (x) { x.classList.remove("is-selected"); });
        t.classList.add("is-selected");
      }
    });
    function toggleChip(chip) {
      var sel = chip.classList.toggle("is-selected");
      var chk = chip.querySelector(".fm-chip__check");
      if (sel && !chk) chip.insertAdjacentHTML("afterbegin", '<span class="fm-chip__check">' + icon("fm-i-check") + "</span>");
      if (!sel && chk) chk.remove();
    }
  }

  window.FuboMobile = { tabbar: fmTabbar, sheet: fmSheet, rails: fmRails, icon: icon };
  function init() { fmTabbar(); fmSheet(); fmRails(); fmToggles(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
