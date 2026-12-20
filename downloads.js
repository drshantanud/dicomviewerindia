// Download links. Paste each installer's public URL between the quotes.
// While a link is empty, its button goes to the contact form instead.
// The version shown under each button is read from the file name.
var BASE = "https://github.com/drshantanud/dicomviewer-downloads/releases/download/v0.1.0.110/";
var DOWNLOADS = {
  demo:   BASE + "SD-DICOM-Viewer-Demo-Setup-0.1.0.110.exe",
  basic:  BASE + "SD-DICOM-Viewer-Basic-Setup-0.1.0.110.exe",
  full:   BASE + "SD-DICOM-Viewer-Setup-0.1.0.110.exe",
  cathos: ""   // SD-DICOM-Viewer-CathOS-Setup-<version>.exe
};

document.querySelectorAll("[data-download]").forEach(function (a) {
  var url = DOWNLOADS[a.getAttribute("data-download")];
  if (url) {
    a.href = url;
    var v = url.match(/-(\d+(?:\.\d+)+)\.exe$/);
    if (v) {
      var m = document.createElement("span");
      m.className = "meta";
      m.textContent = "Version " + v[1];
      a.insertAdjacentElement("afterend", m);
    }
  } else {
    a.textContent = "Request download";
  }
});
// Razorpay payment links. Paste each Payment Page URL between the quotes.
// While a link is empty, its Buy button goes to the contact form with that licence chosen.
var PAY_LINKS = {
  year:     "",   // 1-year licence, Rs 25,000
  lifetime: ""    // Lifetime licence, Rs 50,000
};
var PLAN_OPTION = { year: "1-year", lifetime: "lifetime" };

document.querySelectorAll("[data-buy]").forEach(function (a) {
  var plan = a.getAttribute("data-buy");
  var url = PAY_LINKS[plan];
  if (url) {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.addEventListener("click", function () {
      var sel = document.querySelector('select[name="edition"]');
      if (!sel) return;
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].text.indexOf(PLAN_OPTION[plan]) !== -1) { sel.selectedIndex = i; break; }
      }
    });
  }
});

var y = document.getElementById("year");
if (y) y.textContent = new Date().getFullYear();
