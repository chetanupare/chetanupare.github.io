(function(){
  document.documentElement.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Theme toggle (persisted; default = OS preference via CSS)
  var btn = document.querySelector("[data-theme-toggle]");
  function currentTheme(){
    var t = document.documentElement.getAttribute("data-theme");
    if(t) return t;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function syncLabel(){ if(btn) btn.textContent = currentTheme() === "dark" ? "Light mode" : "Dark mode"; }
  syncLabel();
  if(btn){
    btn.addEventListener("click", function(){
      var next = currentTheme() === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try{ localStorage.setItem("theme", next); }catch(e){}
      syncLabel();
    });
  }

  // Pune clock (Asia/Kolkata), updated per minute; static text remains as fallback
  var clock = document.querySelector("[data-clock]");
  if(clock){
    var fmt = new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"2-digit",minute:"2-digit",hour12:false});
    function tick(){ clock.textContent = fmt.format(new Date()) + " IST"; }
    tick();
    setInterval(tick, 30000);
  }

  // Hero proof counter: count 0 -> 10 once, landing on the exact verified integer
  var counter = document.querySelector("[data-count-to]");
  if(counter && !reduce){
    var target = parseInt(counter.getAttribute("data-count-to"), 10) || 0;
    var started = false;
    function run(){
      if(started) return; started = true;
      var start = null, dur = 600;
      function step(ts){
        if(!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        counter.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if(p < 1) requestAnimationFrame(step); else counter.textContent = String(target);
      }
      requestAnimationFrame(step);
    }
    if("IntersectionObserver" in window){
      var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ run(); io.disconnect(); } }); }, {threshold:.4});
      io.observe(counter);
    } else { run(); }
  }

  // Scroll reveals: fade + 8px rise, staggered 60ms per row within each group, once only
  if(!reduce && "IntersectionObserver" in window){
    var els = document.querySelectorAll(".reveal");
    els.forEach(function(el, i){ el.style.transitionDelay = ((i % 6) * 60) + "ms"; });
    var io2 = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("is-in"); io2.unobserve(e.target); } });
    }, {threshold:.12});
    els.forEach(function(el){ io2.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("is-in"); });
  }
})();
