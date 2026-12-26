/* Ô chú thích giới thiệu từng chỗ trên trang. Bấm OK hoặc bấm ra ngoài thì sang chỗ kế tiếp.
   CHI_DAN.chay([[bộ chọn, tiêu đề, lời], ...], xong); người dùng ẩn thì lưu hoc:cd = 0. Tự đứng riêng để dùng được cả trong bàn đo. */
(function () {
  var KHOA = "cam:cd", lop = null, don = null;
  var css = document.createElement("style");
  css.textContent = ".cd{position:fixed;inset:0;z-index:90;cursor:pointer}.cd-vien{position:fixed;border-radius:14px;box-shadow:0 0 0 2px #ffffff,0 0 0 4px #16805f,0 0 0 200vmax rgba(20,34,28,.45);transition:left .22s,top .22s,width .22s,height .22s;pointer-events:none}" +
    ".cd-o{position:fixed;box-sizing:border-box;width:min(290px,calc(100vw - 24px));padding:16px 18px 14px;border-radius:18px;cursor:default;color:#17211d;font:15px/1.5 -apple-system,BlinkMacSystemFont,'Segoe UI Variable Text','Segoe UI',system-ui,sans-serif;background:linear-gradient(160deg,#ffffff,#f1f5f3);box-shadow:inset 0 1px 0 #fff,0 0 0 1px #c0ccc6,0 18px 50px rgba(20,40,32,.3)}" +
    ".cd-o small{color:#4a5a53;font-size:13px;font-variant-numeric:tabular-nums}.cd-o b{display:block;font-size:17px;line-height:1.3;margin:2px 0 5px}.cd-o p{margin:0}.cd-n{display:flex;align-items:center;gap:8px;margin-top:14px}" +
    ".cd-n button{font:600 14px/1 inherit;font-family:inherit;min-height:38px;border:0;border-radius:99px;padding:0 16px;cursor:pointer;color:#33453d;background:none}.cd-n .an{padding:0 8px;margin-left:-8px;margin-right:auto;text-decoration:underline;text-underline-offset:3px}.cd-n .ok{min-width:74px;color:#ffffff;background:linear-gradient(180deg,#16805f,#0f6b4f);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 1px 3px rgba(10,40,30,.4)}.cd-n button:focus-visible{outline:3px solid #16805f;outline-offset:2px}" +
    "@media(prefers-reduced-motion:reduce){.cd-vien{transition:none}}";
  document.head.appendChild(css);
  function bat() { try { return localStorage.getItem(KHOA) !== "0"; } catch (e) { return true; } }
  function dat(b) { try { b ? localStorage.removeItem(KHOA) : localStorage.setItem(KHOA, "0"); } catch (e) { /* trình duyệt chặn bộ nhớ */ } }
  function thay(s) { return Array.prototype.filter.call(document.querySelectorAll(s), function (e) { var r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && r.right > 0 && r.left < innerWidth && getComputedStyle(e).visibility !== "hidden"; })[0]; }
  function dung() { if (!lop) return; lop.remove(); lop = null; don(); }
  function chay(ds, xong) {
    dung(); ds = ds.filter(function (b) { return thay(b[0]); }); if (!ds.length) { if (xong) xong(); return; }
    var i = 0, cu = document.activeElement, vien = document.createElement("div"), o = document.createElement("div");
    lop = document.createElement("div"); lop.className = "cd"; vien.className = "cd-vien"; o.className = "cd-o"; o.setAttribute("role", "dialog"); o.setAttribute("aria-live", "polite"); o.setAttribute("aria-label", "Chú thích sử dụng");
    lop.appendChild(vien); lop.appendChild(o); document.body.appendChild(lop);
    function dat_() {
      if (!lop) return; var e = thay(ds[i][0]); if (!e) return ke();
      var r = e.getBoundingClientRect(), g = 6, x = Math.max(4, r.left - g), y = Math.max(4, r.top - g), p = Math.min(innerWidth - 4, r.right + g), d = Math.min(innerHeight - 4, r.bottom + g), w = o.offsetWidth, h = o.offsetHeight, k = 16, ox, oy;
      vien.style.cssText = "left:" + x + "px;top:" + y + "px;width:" + (p - x) + "px;height:" + (d - y) + "px";
      ox = Math.min(Math.max(12, x), innerWidth - w - 12); oy = Math.min(Math.max(12, y), innerHeight - h - 12);
      if (d + k + h < innerHeight) oy = d + k; else if (y - k - h > 0) oy = y - k - h; else if (p + k + w < innerWidth) ox = p + k; else if (x - k - w > 0) ox = x - k - w;
      else { ox = (x + p - w) / 2; oy = (y + d - h) / 2; }
      ox = Math.min(Math.max(12, ox), Math.max(12, innerWidth - w - 12)); oy = Math.min(Math.max(12, oy), Math.max(12, innerHeight - h - 12));   // chỗ được giới thiệu quá lớn: đặt ô ở giữa
      o.style.left = Math.round(ox) + "px"; o.style.top = Math.round(oy) + "px";
    }
    function hien() {
      var b = ds[i], e = thay(b[0]); if (!e) return ke(); if (e.scrollIntoView) e.scrollIntoView({ block: "nearest", inline: "nearest" });
      o.innerHTML = "<small>" + (i + 1) + "/" + ds.length + "</small><b>" + b[1] + "</b><p>" + b[2] + '</p><div class="cd-n"><button type="button" class="an">Ẩn hướng dẫn</button><button type="button" class="ok">OK</button></div>';
      dat_(); o.querySelector(".ok").focus({ preventScroll: true });
    }
    function ke() { if (++i < ds.length) hien(); else { dat(false); dung(); if (xong) xong(); } }
    function phim(e) { if (e.key === "Escape") { e.preventDefault(); dung(); } if (e.key !== "Tab") e.stopPropagation(); else { var n = o.querySelectorAll("button"); if (document.activeElement === n[1] && !e.shiftKey) { e.preventDefault(); n[0].focus(); } else if (document.activeElement === n[0] && e.shiftKey) { e.preventDefault(); n[1].focus(); } } }
    lop.addEventListener("click", function (e) {
      e.stopPropagation(); if (e.target.closest(".an")) { dat(false); dung(); return; }
      if (e.target.closest(".ok") || !e.target.closest(".cd-o")) ke();
    });
    addEventListener("resize", dat_); addEventListener("keydown", phim, true);
    don = function () { removeEventListener("resize", dat_); removeEventListener("keydown", phim, true); if (cu && cu.isConnected && cu.focus) cu.focus({ preventScroll: true }); };
    hien();
  }
  window.CHI_DAN = { chay: chay, dung: dung, bat: bat, dat: dat, dang: function () { return !!lop; } };

  /* phần chạy trong trang bàn đo */
  if (!document.getElementById("khu-bo")) return;
  var BD = [
    ["#khu-bo", "Bo mạch", "Kéo từ chốt này sang chốt kia để cắm dây, hoặc bấm lần lượt hai chốt. Bấm vào dây để gỡ, bấm vào jumper để đóng hoặc mở."],
    ["#nguon", "Nguồn", "Lấy điện áp cố định hoặc vặn núm để chỉnh nguồn, rồi nối sang bo."],
    ["#may-phat", "Máy phát", "Chọn dạng sóng, tần số, biên độ rồi bấm ON/OFF để bật."],
    ["#dong-ho", "Đồng hồ", "Vặn núm chọn thang đo, nối que vào điểm cần đo."],
    ["#man", "Dao động ký", "Hiện dạng sóng của hai kênh CH1 và CH2. Bấm Tự chỉnh khi chưa thấy sóng."],
    ["#bd-go", "Làm lại từ đầu", "Gỡ toàn bộ dây trên bàn. Lỡ tay thì bấm Hoàn tác."]];
  document.getElementById("bd-giup").onclick = function () { chay(BD); };
  if (bat() && location.hash) setTimeout(function () { chay(BD); }, 900);
})();
