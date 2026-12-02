cat > js/script.js <<'EOF'
// Funciones de demostracion para Parqueadero IUSH

const campoMonto = document.getElementById("montoPersonalizado");
const botonesMonto = document.querySelectorAll(".btn-monto");
const subtotal = document.getElementById("subtotal");
const total = document.getElementById("total");

function formatoPesos(valor) {
    return "$" + Number(valor).toLocaleString("es-CO") + " COP";
}

// Actualizar el total de la recarga
function actualizarTotal() {
    const valor = Number(campoMonto.value) || 0;

    subtotal.textContent = formatoPesos(valor);
    total.textContent = formatoPesos(valor);
}

// Seleccionar montos sugeridos
botonesMonto.forEach(function (boton) {
    boton.addEventListener("click", function () {
        botonesMonto.forEach(function (otroBoton) {
            otroBoton.classList.remove("active");
        });

        boton.classList.add("active");
        campoMonto.value = boton.dataset.monto;

        actualizarTotal();
    });
});

// Actualizar cuando se escribe un monto
campoMonto.addEventListener("input", function () {
    botonesMonto.forEach(function (boton) {
        boton.classList.toggle(
            "active",
            Number(boton.dataset.monto) === Number(campoMonto.value)
        );
    });

    actualizarTotal();
});

// Simular una recarga
document.getElementById("btnRecargar").addEventListener("click", function () {
    const monto = Number(campoMonto.value);
    const medioPago = document.querySelector('input[name="pago"]:checked');

    if (!Number.isFinite(monto) || monto < 2000 || monto > 200000) {
        alert("Ingresa un monto entre $2.000 y $200.000 COP.");
        campoMonto.focus();
        return;
    }

    if (!medioPago) {
        alert("Selecciona un medio de pago.");
        return;
    }

    alert(
        "Esta es una demostracion.\n\n" +
        "Monto: " + formatoPesos(monto) + "\n" +
        "Medio de pago: " + medioPago.value + "\n\n" +
        "No se realizo ningun cobro real."
    );
});

// Simular activacion del saldo pendiente
document.getElementById("btnActivar").addEventListener("click", function () {
    const elementoPendiente = document.getElementById("saldoPendiente");
    const elementoDisponible = document.getElementById("saldoDisponible");

    const saldoPendiente = Number(
        elementoPendiente.textContent.replace(/[^0-9]/g, "")
    );

    const saldoDisponible = Number(
        elementoDisponible.textContent.replace(/[^0-9]/g, "")
    );

    if (saldoPendiente <= 0) {
        alert("No tienes saldo pendiente por activar.");
        return;
    }

    const confirmar = confirm(
        "Deseas simular la activacion de " + formatoPesos(saldoPendiente) + "?"
    );

    if (confirmar) {
        const nuevoSaldo = saldoDisponible + saldoPendiente;

        elementoDisponible.innerHTML =
            formatoPesos(nuevoSaldo).replace(" COP", " <small>COP</small>");

        elementoPendiente.innerHTML = "$0 <small>COP</small>";

        alert("Saldo activado en esta demostracion. No se realizo ningun cobro real.");
    }
});

// Valores iniciales
actualizarTotal();
EOF