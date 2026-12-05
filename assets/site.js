(function () {
  var PHONE_HREF = "tel:+905536108482";
  var WA_NUMBER = "905536108482";

  var ICON_MENU =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu h-6 w-6" aria-hidden="true"><path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h16"></path></svg>';
  var ICON_X =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x h-6 w-6" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>';
  var ICON_PHONE =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-phone h-4 w-4" aria-hidden="true"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg>';
  var ICON_CHECK =
    '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check mx-auto h-14 w-14 text-whatsapp" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>';

  function waLink(text) {
    return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
  }

  function initMobileMenu() {
    var button = document.querySelector('button[aria-controls="mobil-menu"]');
    var header = document.querySelector("header");
    var desktopNav = header && header.querySelector('nav[aria-label="Ana menü"]');
    if (!button || !header || !desktopNav) return;

    var waButton = header.querySelector('a[href^="https://wa.me/"]');
    var menu = null;

    function build() {
      var nav = document.createElement("nav");
      nav.id = "mobil-menu";
      nav.setAttribute("aria-label", "Mobil menü");
      nav.className = "border-t border-white/10 bg-navy px-4 pb-5 xl:hidden";

      var ul = document.createElement("ul");
      ul.className = "flex flex-col py-2";
      desktopNav.querySelectorAll("a").forEach(function (link) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = link.getAttribute("href");
        a.textContent = link.textContent;
        a.className = "block rounded-md px-3 py-3 font-medium text-white/85 data-[status=active]:text-accent";
        if (link.getAttribute("data-status") === "active") {
          a.setAttribute("data-status", "active");
          a.setAttribute("aria-current", "page");
        }
        a.addEventListener("click", close);
        li.appendChild(a);
        ul.appendChild(li);
      });

      var actions = document.createElement("div");
      actions.className = "grid gap-2 sm:grid-cols-2";
      if (waButton) {
        var wa = waButton.cloneNode(true);
        wa.className = wa.className
          .replace(/\bpx-3\.5 py-2 text-sm\b/, "px-5 py-3 text-sm")
          .replace(/\bhidden sm:inline-flex\b/, "inline-flex w-full");
        var waIcon = wa.querySelector("svg");
        if (waIcon) waIcon.setAttribute("class", waIcon.getAttribute("class").replace("h-4 w-4", "h-5 w-5"));
        wa.lastChild.textContent = "WhatsApp'tan İletişime Geç";
        actions.appendChild(wa);
      }
      var call = document.createElement("a");
      call.href = PHONE_HREF;
      call.className =
        "inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white";
      call.innerHTML = ICON_PHONE + " Hemen Ara";
      actions.appendChild(call);

      nav.appendChild(ul);
      nav.appendChild(actions);
      return nav;
    }

    function open() {
      menu = menu || build();
      header.appendChild(menu);
      button.setAttribute("aria-expanded", "true");
      button.setAttribute("aria-label", "Menüyü kapat");
      button.innerHTML = ICON_X;
    }

    function close() {
      if (menu && menu.parentNode) menu.parentNode.removeChild(menu);
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Menüyü aç");
      button.innerHTML = ICON_MENU;
    }

    button.addEventListener("click", function () {
      button.getAttribute("aria-expanded") === "true" ? close() : open();
    });
  }

  function initAccordions() {
    document.querySelectorAll("button[data-radix-collection-item]").forEach(function (trigger) {
      var item = trigger.closest("div[data-state]");
      var heading = trigger.parentElement;
      var region = document.querySelector('[aria-labelledby="' + trigger.id + '"]');
      if (!item || !region) return;
      trigger.setAttribute("aria-controls", region.id);

      function setState(state) {
        [item, heading, trigger, region].forEach(function (el) {
          el.setAttribute("data-state", state);
        });
        trigger.setAttribute("aria-expanded", state === "open" ? "true" : "false");
      }

      function measure() {
        region.style.setProperty("--radix-collapsible-content-height", region.scrollHeight + "px");
      }

      item.voltexClose = function () {
        if (item.getAttribute("data-state") !== "open") return;
        measure();
        setState("closed");
        region.addEventListener(
          "animationend",
          function done() {
            if (item.getAttribute("data-state") === "closed") region.hidden = true;
          },
          { once: true }
        );
      };

      trigger.addEventListener("click", function () {
        if (item.getAttribute("data-state") === "open") {
          item.voltexClose();
          return;
        }
        var root = item.parentElement;
        root.querySelectorAll(":scope > div[data-state='open']").forEach(function (other) {
          if (other.voltexClose) other.voltexClose();
        });
        region.hidden = false;
        measure();
        setState("open");
      });
    });
  }

  function initContactForm() {
    var form = document.querySelector("form[novalidate]");
    if (!form || !form.querySelector('[name="full_name"]')) return;
    var container = form.parentElement;
    var submit = form.querySelector('button[type="submit"]');
    var originalForm = form;

    function showError(message) {
      var alert = form.querySelector('[role="alert"]');
      if (!message) {
        if (alert) alert.remove();
        return;
      }
      if (!alert) {
        alert = document.createElement("p");
        alert.setAttribute("role", "alert");
        alert.className = "rounded-lg bg-destructive/10 px-4 py-3 text-sm text-destructive";
        form.insertBefore(alert, submit);
      }
      alert.textContent = message;
    }

    function showSuccess() {
      var status = document.createElement("div");
      status.setAttribute("role", "status");
      status.className = "py-10 text-center";
      status.innerHTML =
        ICON_CHECK +
        '<h2 class="mt-4 text-2xl font-extrabold text-navy">Mesajınız alındı</h2>' +
        '<p class="mt-2 text-muted-foreground">Teşekkür ederiz. Talebinizi inceleyip verdiğiniz telefon numarası üzerinden size dönüş yapacağız. Acil durumlar için WhatsApp\'tan yazabilirsiniz.</p>';
      var again = document.createElement("button");
      again.type = "button";
      again.className = "mt-6 font-semibold text-navy underline";
      again.textContent = "Yeni mesaj gönder";
      again.addEventListener("click", function () {
        originalForm.reset();
        container.replaceChild(originalForm, status);
      });
      status.appendChild(again);
      container.replaceChild(status, form);
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      showError(null);
      var data = new FormData(form);
      var fullName = String(data.get("full_name") || "").trim();
      var phone = String(data.get("phone") || "").trim();
      var message = String(data.get("message") || "").trim();

      if (!/^[0-9+()\s-]{10,20}$/.test(phone)) {
        showError("Lütfen geçerli bir telefon numarası yazın.");
        return;
      }
      if (!data.get("consent")) {
        showError("Devam etmek için aydınlatma metnini okuduğunuzu onaylayın.");
        return;
      }
      if (fullName.length < 2 || fullName.length > 100 || message.length < 5 || message.length > 2000) {
        showError("Lütfen tüm alanları doğru şekilde doldurun.");
        return;
      }

      var text =
        "Merhaba, VOLTEX ELEKTRİK web sitesindeki iletişim formundan yazıyorum.\n\n" +
        "Ad Soyad: " + fullName + "\n" +
        "Telefon: " + phone + "\n" +
        "Hizmet: " + data.get("category") + "\n\n" +
        message;
      window.open(waLink(text), "_blank", "noopener");
      showSuccess();
    });
  }

  initMobileMenu();
  initAccordions();
  initContactForm();
})();
