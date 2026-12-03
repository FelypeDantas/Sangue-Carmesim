document.addEventListener("DOMContentLoaded", () => {
  // MENU RESPONSIVO
  const menuButton = document.getElementById("menu-toggle");
  const navigation = document.getElementById("site-nav");

  function closeMenu() {
    if (!menuButton || !navigation) return;

    navigation.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
  }

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("is-open");

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu" : "Abrir menu"
      );
    });

    // Fecha o menu ao clicar em um link
    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Fecha o menu ao pressionar Esc
    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        navigation.classList.contains("is-open")
      ) {
        closeMenu();
        menuButton.focus();
      }
    });

    // Fecha o menu ao voltar para a versão desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) {
        closeMenu();
      }
    });
  }

  // ANIMAÇÕES DE ENTRADA AO ROLAR A PÁGINA
  const animatedElements = document.querySelectorAll(
    ".reveal, .reveal-up, .reveal-left, .reveal-right"
  );

  if ("IntersectionObserver" in window && animatedElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observerInstance.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    animatedElements.forEach((element) => {
      observer.observe(element);
    });
  } else {
    // Garante que o conteúdo apareça em navegadores sem suporte
    animatedElements.forEach((element) => {
      element.classList.add("is-visible");
    });
  }
});