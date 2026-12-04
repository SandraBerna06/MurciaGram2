/**
 * Galería · MurciaGram
 * Activa los botones "me gusta": al hacer clic cambian a rojo (rellenos)
 * y marcan la tarjeta. El estado se guarda en este navegador.
 */
(() => {
  const CLAVE = "murciagram.likes.v1";

  function leerLikes() {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE) || "[]");
      return new Set(Array.isArray(datos) ? datos : []);
    } catch {
      return new Set();
    }
  }

  function guardarLikes(likes) {
    localStorage.setItem(CLAVE, JSON.stringify([...likes]));
  }

  function aplicarEstado(boton, activo) {
    boton.setAttribute("aria-pressed", String(activo));
    const tarjeta = boton.closest(".card");
    if (tarjeta) tarjeta.classList.toggle("is-liked", activo);

    const nombre = boton.dataset.like || "este municipio";
    const etiqueta = activo
      ? `Quitar ${nombre} de favoritos`
      : `Marcar ${nombre} como favorito`;
    boton.setAttribute("aria-label", etiqueta);
    boton.title = activo ? "Quitar de favoritos" : "Me gusta";
  }

  function iniciar() {
    const botones = document.querySelectorAll("[data-like]");
    if (!botones.length) return;

    const likes = leerLikes();

    botones.forEach((boton) => {
      const id = boton.dataset.like;
      aplicarEstado(boton, likes.has(id));

      boton.addEventListener("click", () => {
        const activo = boton.getAttribute("aria-pressed") === "true";
        const siguiente = !activo;

        if (siguiente) likes.add(id);
        else likes.delete(id);

        aplicarEstado(boton, siguiente);
        guardarLikes(likes);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();
