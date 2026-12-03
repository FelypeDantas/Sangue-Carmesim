
"use strict";

document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     1. MENU DE NAVEGAÇÃO
  ========================================= */

  const menuButton = document.getElementById("menu-toggle");
  const navigation = document.getElementById("site-nav");

  const mobileScreen = window.matchMedia("(max-width: 700px)");

  if (menuButton && navigation) {

    /**
     * Atualiza o estado visual e acessível do menu.
     */
    function setMenuState(isOpen) {
      navigation.classList.toggle("is-open", isOpen);

      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu" : "Abrir menu"
      );
    }

    /**
     * Abre ou fecha o menu.
     */
    function toggleMenu() {
      const isOpen =
        navigation.classList.contains("is-open");

      setMenuState(!isOpen);
    }

    /**
     * Fecha o menu e, opcionalmente,
     * devolve o foco ao botão.
     */
    function closeMenu(returnFocus = false) {
      if (!navigation.classList.contains("is-open")) {
        return;
      }

      setMenuState(false);

      if (returnFocus) {
        menuButton.focus();
      }
    }

    // Clique no botão
    menuButton.addEventListener("click", toggleMenu);

    // Fecha ao selecionar uma opção
    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });

    // Fecha ao clicar fora do menu
    document.addEventListener("click", (event) => {
      const clickedInsideMenu =
        navigation.contains(event.target);

      const clickedButton =
        menuButton.contains(event.target);

      if (!clickedInsideMenu && !clickedButton) {
        closeMenu();
      }
    });

    // Fecha ao pressionar Esc
    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        navigation.classList.contains("is-open")
      ) {
        closeMenu(true);
      }
    });

    // Fecha automaticamente ao entrar na versão desktop
    function handleScreenChange(event) {
      if (!event.matches) {
        closeMenu();
      }
    }

    if (mobileScreen.addEventListener) {
      mobileScreen.addEventListener("change", handleScreenChange);
    } else {
      // Compatibilidade com navegadores antigos
      mobileScreen.addListener(handleScreenChange);
    }
  }


  /* =========================================
     2. ANIMAÇÕES DE ENTRADA
  ========================================= */

  const animatedElements = document.querySelectorAll(
    ".reveal, .reveal-up, .reveal-left, .reveal-right"
  );

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /**
   * Torna todos os elementos visíveis.
   * Utilizado em navegadores sem suporte
   * ou quando o usuário prefere menos animações.
   */
  function showAllElements() {
    animatedElements.forEach((element) => {
      element.classList.add("is-visible");
    });
  }

  // Não executa animações se o usuário
  // tiver solicitado movimento reduzido.
  if (prefersReducedMotion) {
    showAllElements();

  } else if (
    "IntersectionObserver" in window &&
    animatedElements.length > 0
  ) {

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            // Para de observar após a animação.
            observerInstance.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -45px 0px"
      }
    );

    animatedElements.forEach((element) => {
      observer.observe(element);
    });

  } else {
    // Alternativa para navegadores antigos.
    showAllElements();
  }


  /* =========================================
     3. NAVEGAÇÃO POR ÂNCORAS
  ========================================= */

  const internalLinks = document.querySelectorAll(
    'a[href^="#"]'
  );

  internalLinks.forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const targetElement = document.querySelector(targetId);

      if (!targetElement) {
        return;
      }

      // Não substitui o comportamento padrão
      // quando o navegador não suporta a navegação suave.
      if (prefersReducedMotion) {
        return;
      }

      event.preventDefault();

      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });


  /* =========================================
     4. ANO AUTOMÁTICO NO RODAPÉ
  ========================================= */

  const yearElements = document.querySelectorAll(
    "[data-current-year]"
  );

  const currentYear = new Date().getFullYear();

  yearElements.forEach((element) => {
    element.textContent = currentYear;
  });

});
