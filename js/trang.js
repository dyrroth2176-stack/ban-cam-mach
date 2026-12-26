/* Trang chọn bo: lọc theo nhóm, tìm theo tên, đánh dấu bo đang cắm dở (localStorage "cam:<mã>"). */
(function () {
  var ds = document.getElementById("ds"), tim = document.getElementById("tim"), nav = document.getElementById("nhom"), nhom = 0;
  function bo(s) { return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/gi, "d").toLowerCase(); }
  function soDay(ma) { try { return JSON.parse(localStorage.getItem("cam:" + ma)).day.length; } catch (e) { return 0; } }
  function the(b) {
    var n = soDay(b[0]);
    return '<a class="bo" href="ban.html#' + b[0] + '"><span class="hinh"><img loading="lazy" src="mach/' + b[0] + '.svg" alt=""></span><span class="chu"><b>' + b[0] + "</b>" + (n ? "<i>" + n + " dây</i>" : "") + "<span>" + b[2] + "</span></span></a>";
  }
  function khoi(ten, m) { return m.length ? "<section><h2>" + ten + '</h2><div class="luoi">' + m.map(the).join("") + "</div></section>" : ""; }
  function ve() {
    var q = bo(tim.value.trim()), m = BO.filter(function (b) { return (!nhom || b[1] === nhom) && (!q || bo(b[0] + " " + b[2] + " " + NHOM[b[1] - 1]).indexOf(q) >= 0); });
    var h = !q && !nhom ? khoi("Đang cắm dở", BO.filter(function (b) { return soDay(b[0]); })) : "";
    NHOM.forEach(function (t, i) { h += khoi(t, m.filter(function (b) { return b[1] === i + 1; })); });
    ds.innerHTML = h || '<p class="trong">Không có bo nào khớp. Thử mã bo như A5-2 hoặc tên mạch.</p>';
  }
  nav.innerHTML = ["Tất cả"].concat(NHOM).map(function (t, i) { return '<button type="button" data-n="' + i + '" aria-pressed="' + !i + '">' + t + "</button>"; }).join("");
  nav.onclick = function (e) {
    var b = e.target.closest("button"); if (!b) return; nhom = +b.dataset.n;
    nav.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); ve();
  };
  tim.oninput = ve; window.addEventListener("pageshow", ve); ve();
})();
