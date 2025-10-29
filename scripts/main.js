// JavaScript para funcionalidades interactivas
document.addEventListener("DOMContentLoaded", () => {
  // Animación de aparición suave para elementos
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in")
      }
    })
  }, observerOptions)

  // Observar todos los elementos con clase 'card'
  document.querySelectorAll(".card").forEach((card) => {
    observer.observe(card)
  })

  // Scroll suave para enlaces internos
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Efecto parallax sutil en el hero
  window.addEventListener("scroll", () => {
    const scrolled = window.pageYOffset
    const hero = document.querySelector(".hero")
    if (hero) {
      hero.style.transform = `translateY(${scrolled * 0.5}px)`
    }
  })

  // Navegación activa
  const currentPage = window.location.pathname.split("/").pop() || "index.html"
  const navLinks = document.querySelectorAll(".nav-menu a")

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.style.color = "var(--accent-gold)"
      link.style.fontWeight = "bold"
    }
  })

  // Mensaje de bienvenida (solo en la página principal)
  if (currentPage === "index.html" || currentPage === "") {
    console.log("🧙‍♂️ Bienvenido a la Tierra Media! Explora todos los secretos de este mundo mágico.")
  }
})

// Función para mostrar información adicional (para futuras implementaciones)
function mostrarInfo(elemento) {
  const info = elemento.getAttribute("data-info")
  if (info) {
    alert(info)
  }
}

// Función para búsqueda (placeholder para futura implementación)
function buscar(termino) {
  console.log(`Buscando: ${termino}`)
  // Aquí se implementaría la lógica de búsqueda
}
