document.documentElement.classList.add("js");

// Tema inicial
const temaGuardado = localStorage.getItem("tema");
const prefiereOscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
const temaInicial = temaGuardado || (prefiereOscuro ? "oscuro" : "claro");

document.documentElement.setAttribute("data-tema", temaInicial);


// Boton de cambio de tema
function iniciarTema() {
  const boton = document.getElementById("tema-toggle");

  boton.addEventListener("click", () => {
    const actual = document.documentElement.getAttribute("data-tema");
    const nuevo = actual === "oscuro" ? "claro" : "oscuro";

    document.documentElement.setAttribute("data-tema", nuevo);
    localStorage.setItem("tema", nuevo);
  });
}


// Efecto de escritura
function iniciarEscritura() {
  const elemento = document.getElementById("rol-escritura");
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!elemento || sinMovimiento) return;

  const palabras = ["C# y .NET", "TypeScript", "SQL", "Testing y CI"];
  let indicePalabra = 0;
  let indiceLetra = 0;
  let borrando = false;

  elemento.classList.add("escribiendo");
  elemento.textContent = "";

  function escribir() {
    const palabra = palabras[indicePalabra];

    indiceLetra += borrando ? -1 : 1;
    elemento.textContent = palabra.slice(0, indiceLetra);

    let espera = borrando ? 50 : 100;

    if (!borrando && indiceLetra === palabra.length) {
      espera = 1800;
      borrando = true;
    } else if (borrando && indiceLetra === 0) {
      borrando = false;
      indicePalabra = (indicePalabra + 1) % palabras.length;
      espera = 400;
    }

    setTimeout(escribir, espera);
  }

  escribir();
}


function iniciarRevelado() {
  const elementos = document.querySelectorAll(".revelar");

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.1 });

  elementos.forEach((elemento) => observador.observe(elemento));
}


// Boton para volver arriba
function iniciarBotonSubir() {
  const boton = document.getElementById("boton-subir");
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.addEventListener("scroll", () => {
    boton.classList.toggle("mostrar", window.scrollY > 500);
  });

  boton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: sinMovimiento ? "auto" : "smooth"
    });
  });
}

// Carrusel
function iniciarCarruseles() {
  const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".carrusel").forEach((carrusel) => {
    const pista = carrusel.querySelector(".carrusel-pista");
    const imagenes = pista.querySelectorAll("img");
    const contenedorPuntos = carrusel.querySelector(".carrusel-puntos");

    function indiceActual() {
      return Math.round(pista.scrollLeft / pista.clientWidth);
    }

    function irA(i) {
      const destino = (i + imagenes.length) % imagenes.length;
      pista.scrollTo({
        left: destino * pista.clientWidth,
        behavior: sinMovimiento ? "auto" : "smooth"
      });
    }

    imagenes.forEach((_, i) => {
      const punto = document.createElement("button");
      punto.type = "button";
      punto.className = "punto";
      punto.setAttribute("aria-label", `Ir a la captura ${i + 1}`);
      punto.addEventListener("click", () => irA(i));
      contenedorPuntos.appendChild(punto);
    });

    const puntos = contenedorPuntos.querySelectorAll(".punto");

    function marcarPunto() {
      const actual = indiceActual();
      puntos.forEach((punto, i) => {
        punto.classList.toggle("activo", i === actual);
      });
    }

    carrusel.querySelector(".anterior").addEventListener("click", () => irA(indiceActual() - 1));
    carrusel.querySelector(".siguiente").addEventListener("click", () => irA(indiceActual() + 1));
    pista.addEventListener("scroll", marcarPunto);
    marcarPunto();
  });
}

// Para la opcion de reduced motion
function iniciarVideos() {
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.querySelectorAll("video[autoplay]").forEach((video) => {
    video.removeAttribute("autoplay");
    video.pause();
    video.setAttribute("controls", "");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  iniciarTema();
  iniciarEscritura();
  iniciarRevelado();
  iniciarBotonSubir();
  iniciarCarruseles();
});