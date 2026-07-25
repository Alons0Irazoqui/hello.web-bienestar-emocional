(function () {
  const whatsappNumber = "5216145140025";
  const loader = document.getElementById("page-loader");
  const header = document.querySelector(".site-header");

  document.body.classList.add("is-loading");

  window.addEventListener("load", () => {
    window.setTimeout(() => {
      loader?.classList.add("loader-hidden");
      document.body.classList.remove("is-loading");
    }, 1450);
  });

  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.getAttribute("data-delay");
        if (delay) {
          entry.target.style.transitionDelay = `${delay}ms`;
        }
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll("[data-reveal], .section-anim-title").forEach((el) => {
    revealObserver.observe(el);
  });

  const countElements = document.querySelectorAll("[data-count]");
  const animatedCounters = new WeakSet();

  const animateCount = (el) => {
    if (animatedCounters.has(el)) return;
    animatedCounters.add(el);

    const target = Number(el.dataset.count || "0");
    const duration = 1550;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toString();

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target.toString();
      }
    };

    requestAnimationFrame(tick);
  };

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
      }
    });
  }, { threshold: 0.5 });

  countElements.forEach((el) => countObserver.observe(el));

  const parallaxTargets = document.querySelectorAll(".services-photo-banner img, .fs-img-col img, .hero-drop-bg");
  let ticking = false;

  const updateParallax = () => {
    const viewportH = window.innerHeight || 1;

    parallaxTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -100 || rect.top > viewportH + 100) return;

      const progress = (rect.top + rect.height / 2 - viewportH / 2) / viewportH;
      const shift = Math.max(-22, Math.min(22, progress * -24));
      if (el.classList.contains("hero-drop-bg")) {
        el.style.transform = `scale(1.05) translate3d(0, ${shift * 0.35}px, 0)`;
      } else {
        el.style.transform = `scale(1.08) translate3d(0, ${shift}px, 0)`;
      }
    });

    ticking = false;
  };

  const requestParallax = () => {
    if (!ticking && window.matchMedia("(min-width: 769px)").matches) {
      ticking = true;
      requestAnimationFrame(updateParallax);
    }
  };

  requestParallax();
  window.addEventListener("scroll", requestParallax, { passive: true });
  window.addEventListener("resize", requestParallax);

  const form = document.querySelector(".contact-form");

  form?.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const nombre = String(formData.get("nombre") || "").trim();
    const telefono = String(formData.get("telefono") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const servicio = String(formData.get("servicio") || "").trim();
    const mensaje = String(formData.get("mensaje") || "").trim();
    const requiredFields = ["nombre", "telefono"];
    let isValid = true;

    form.querySelectorAll(".field-error").forEach((field) => field.classList.remove("field-error"));

    requiredFields.forEach((name) => {
      const field = form.querySelector(`[name="${name}"]`);
      if (!String(formData.get(name) || "").trim()) {
        field?.classList.add("field-error");
        isValid = false;
      }
    });

    if (!isValid) {
      const firstError = form.querySelector(".field-error");
      firstError?.focus();
      return;
    }

    const text = [
      "Hola Lic. Guadalupe Pacheco, quiero agendar una cita.",
      "",
      `Nombre: ${nombre}`,
      `Teléfono: ${telefono}`,
      email ? `Correo: ${email}` : "",
      servicio ? `Servicio de interés: ${servicio}` : "",
      mensaje ? `Mensaje: ${mensaje}` : "",
      "",
      "Vi en la página que la primera consulta tiene 50% de descuento."
    ].filter(Boolean).join("\n");

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
})();
