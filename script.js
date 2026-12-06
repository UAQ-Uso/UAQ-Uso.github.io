(function() {
  var P = ["sistema", "marca"];

  function show() {
    var h = (location.hash || "").slice(1);
    if (P.indexOf(h) < 0) {
      h = document.getElementById("marca").hidden ? "sistema" : "marca";
    }
    P.forEach(function(p) {
      document.getElementById(p).hidden = (p !== h);
      var a = document.getElementById("n-" + p);
      if (p === h) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("hashchange", function() {
    var h = (location.hash || "").slice(1);
    if (P.indexOf(h) >= 0) {
      show();
      window.scrollTo(0, 0);
    }
  });

  show();

  document.querySelectorAll("[data-go]").forEach(function(b) {
    b.addEventListener("click", function() {
      document.getElementById(b.dataset.go).scrollIntoView({ behavior: "smooth" });
    });
  });

  var S = [
    [
      "Inicio",
      "img/home.jpg",
      "Buscas por nombre, eliges una categoría o marcas filtros de talla y color, y añades una prenda al carrito.",
      "La prenda aparece en el Resumen de compra con su subtotal y el costo de envío."
    ],
    [
      "Detalle de producto",
      "img/detalle.jpg",
      "Eliges la talla y el color de la prenda y presionas Añadir al carrito.",
      "Si falta una opción, te avisa en rojo qué elegir antes de continuar."
    ],
    [
      "Envío – Facturación",
      "img/envio.jpg",
      "Escribes tu nombre completo, dirección, ciudad y código postal, y presionas Continuar.",
      "Los campos incompletos o inválidos se marcan en rojo y no te dejan avanzar."
    ],
    [
      "Información de pago",
      "img/pago.jpg",
      "Capturas el número de tarjeta, el vencimiento (MM/AA) y el CVV, y revisas el total.",
      "Ves el subtotal, el envío y el total, y un aviso de que el pago se está procesando."
    ],
    [
      "Confirmación",
      "img/confirmacion.jpg",
      "Revisas el mensaje final y presionas Volver al inicio.",
      "Te muestra «Compra realizada con éxito» y tu número de pedido."
    ]
  ];

  var box = document.getElementById("tabs");
  var shot = document.getElementById("shot");
  var hc = document.getElementById("haces");
  var dc = document.getElementById("dice");
  var bs = [];

  function pick(i) {
    S.forEach(function(_, j) {
      bs[j].setAttribute("aria-pressed", j === i ? "true" : "false");
    });
    shot.src = S[i][1];
    shot.alt = "Pantalla " + S[i][0];
    hc.textContent = S[i][2];
    dc.textContent = S[i][3];
  }

  S.forEach(function(s, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "tab";
    b.textContent = (i + 1) + " · " + s[0];
    b.addEventListener("click", function() {
      pick(i);
    });
    box.appendChild(b);
    bs.push(b);
  });

  pick(0);
})();