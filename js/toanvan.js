(function(){var d=document,h=[].slice.call(d.querySelectorAll(".vb-toc-side a")),m=d.querySelector(".vb-toc-m"),q=matchMedia("(min-width:1024px)");
d.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-copy]");if(a&&navigator.clipboard){navigator.clipboard.writeText(location.origin+location.pathname+a.getAttribute("href")).then(function(){a.setAttribute("data-ok","")},function(){});}});
if(m){var f=function(){m.open=false};f();}
if(!h.length||!window.IntersectionObserver)return;
var o=new IntersectionObserver(function(e){e.forEach(function(i){if(i.isIntersecting)h.forEach(function(x){if(x.hash=="#"+i.target.id){x.setAttribute("aria-current","true");var b=x.closest("nav");if(q.matches&&b&&b.scrollHeight>b.clientHeight){var t=x.offsetTop-b.clientHeight/2;b.scrollTop=t}}else x.removeAttribute("aria-current")})})},{rootMargin:"-88px 0px -65% 0px"});
h.forEach(function(x){var t=d.getElementById(x.hash.slice(1));t&&o.observe(t)});})();
