document.addEventListener("DOMContentLoaded",function(){var e=document.getElementById("thumbs"),t=document.getElementById("largeImg");e&&t&&e.addEventListener("click",function(e){e.preventDefault();var n,a=e.target;"IMG"===a.tagName&&(n=a.closest("a")),"A"===a.tagName&&(n=a),n&&(t.src=n.href)})});
//# sourceMappingURL=index.2efe9c01.js.map
