const URL_API = "http://127.0.0.1:8000/api";
const token = localStorage.getItem('token');

let todasLasPoleras = [];
let carrito = [];
let idPedidoActual = null;
let datosClienteCompletos = false;
let pollingTimeout = null; // Reemplaza setInterval para mitigar el error 429 masivo

document.addEventListener("DOMContentLoaded", () => {
    const userString = localStorage.getItem('user');
    const emailDisplay = document.getElementById("user-email");
    if (emailDisplay) emailDisplay.textContent = userString ? JSON.parse(userString).email : "Invitado";

    cargarFiltrosDinamicos();
    cargarTienda();
});

// Carga simultánea y segura de Categorías y Países para los selectores
async function cargarFiltrosDinamicos() {
    try {
        // Ejecución en paralelo para optimizar la velocidad de carga
        const [resCat, resPais] = await Promise.all([
            fetch(`${URL_API}/categorias`),
            fetch(`${URL_API}/paises`)
        ]);

        if (resCat.ok) {
            const jsonCat = await resCat.json();
            const categorias = jsonCat.data || jsonCat || [];
            const selectCat = document.getElementById("filtro-categoria");
            if (selectCat && Array.isArray(categorias)) {
                selectCat.innerHTML = '<option value="todos">Todos los Mundiales</option>';
                categorias.forEach(cat => {
                    const option = document.createElement("option");
                    option.value = cat.categoria_id;
                    option.textContent = cat.category_name;
                    selectCat.appendChild(option);
                });
            }
        }

        if (resPais.ok) {
            const jsonPais = await resPais.json();
            const paises = jsonPais.data || jsonPais || [];
            const selectPais = document.getElementById("filtro-pais");
            if (selectPais && Array.isArray(paises)) {
                selectPais.innerHTML = '<option value="todos">Todos los Países</option>';
                paises.forEach(p => {
                    const option = document.createElement("option");
                    // Se usa pais_id o id según tu esquema de base de datos
                    option.value = p.pais_id || p.id;
                    option.textContent = p.pais_name;
                    selectPais.appendChild(option);
                });
            }
        }
    } catch (e) {
        console.error("Error al poblar los filtros dinámicos de la interfaz:", e);
    }
}

async function cargarTienda() {
    try {
        const res = await fetch(`${URL_API}/poleras`);
        if (!res.ok) throw new Error("No se pudo obtener el catálogo de poleras.");
        const json = await res.json();
        todasLasPoleras = (json.data || json || []).sort(() => Math.random() - 0.5);
        renderizarCatalogo(todasLasPoleras);
    } catch (error) {
        console.error("Error cargando catálogo:", error);
    }
}

// Función encargada de realizar el filtrado cruzado en memoria (Filtra de inmediato)
function filtrarProductos() {
    const valorCategoria = document.getElementById("filtro-categoria").value;
    const valorPais = document.getElementById("filtro-pais").value;

    const productosFiltrados = todasLasPoleras.filter(p => {
        const cumpleCategoria = (valorCategoria === "todos" || String(p.categoria_id) === String(valorCategoria));
        const cumplePais = (valorPais === "todos" || String(p.pais_id) === String(valorPais));
        return cumpleCategoria && cumplePais;
    });

    renderizarCatalogo(productosFiltrados);
}

function renderizarCatalogo(lista) {
    const container = document.getElementById("catalogo-tienda");
    if (!container) return;

    container.innerHTML = "";
    if (lista.length === 0) {
        container.innerHTML = `<p style="color: gray; padding: 20px;">No se encontraron poleras con los filtros seleccionados.</p>`;
        return;
    }

    lista.forEach(p => {

        const nombreArchivo = p.polera_name + ".png";
        const imagenSrc = `http://127.0.0.1:8000/storage/poleras/${encodeURIComponent(nombreArchivo)}`;

        const renderImagen = `<img src="${imagenSrc}" style="width:100%; height:100%; object-fit:cover; border-radius:6px;" onerror="this.onerror=null; this.src='img/sin-imagen.png';">`;

        container.innerHTML += `
            <div class="product-card" style="background: #161b22; border: 1px solid #30363d; padding: 15px; border-radius: 8px; display:flex; flex-direction:column; gap:10px;">
                <div class="product-img-placeholder" style="height: 150px; background: #0d1117; border-radius: 6px; display:flex; justify-content:center; align-items:center; overflow:hidden;">${renderImagen}</div>
                <div class="product-info">
                    <h4 style="margin:0; color:white; font-size:15px;">${p.polera_name || p.nombre || 'Polera'}</h4>
                    <p style="color:gray; font-size:12px; margin:5px 0;">Stock: ${p.stock_actual} U. | ${p.polera_type || 'Manga Corta'}</p>
                    <div class="product-price-row" style="display:flex; justify-content:space-between; align-items:center; margin-top:10px;">
                        <span class="product-price" style="color:#2ea44f; font-weight:bold;">Bs. ${p.price || p.precio_venta}</span>
                        <button class="btn-action btn-primary" onclick="agregarAlCarrito(${p.polera_id || p.id})" style="background:#2ea44f; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer;"><i class="fa-solid fa-cart-plus"></i></button>
                    </div>
                </div>
            </div>`;
    });
}

function agregarAlCarrito(id) {
    const producto = todasLasPoleras.find(p => (p.polera_id || p.id) === id);
    if (!producto || producto.stock_actual <= 0) return alert("Producto agotado o no disponible.");

    const existe = carrito.find(item => item.polera_id === id);
    if (existe) {
        if (existe.cantidad >= producto.stock_actual) return alert("Límite de stock alcanzado.");
        existe.cantidad++;
    } else {
        carrito.push({ 
            polera_id: producto.polera_id || producto.id, 
            polera_name: producto.polera_name || producto.nombre, 
            price: producto.price || producto.precio_venta, 
            cantidad: 1 
        });
    }
    actualizarInterfazCarrito();
}

function actualizarInterfazCarrito() {
    const container = document.getElementById("items-carrito");
    const btnAccion = document.getElementById("btn-accion-carrito");
    if (!container || !btnAccion) return;

    let total = 0; container.innerHTML = "";

    if (carrito.length === 0) {
        container.innerHTML = `<p style="color: gray; text-align: center; margin-top: 20px;">El carrito está vacío</p>`;
        document.getElementById("total-carrito").textContent = "Bs. 0.00";
        btnAccion.style.display = 'none';
        return;
    }

    carrito.forEach(item => {
        total += item.price * item.cantidad;
        container.innerHTML += `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; border-bottom:1px solid #21262d; padding-bottom:5px;">
                <span style="font-size:12px; color:white;">${item.cantidad}x ${item.polera_name}</span>
                <button onclick="eliminarDelCarrito(${item.polera_id})" style="background:none; border:none; color:#f85149; cursor:pointer;"><i class="fa-solid fa-trash"></i></button>
            </div>`;
    });

    document.getElementById("total-carrito").textContent = `Bs. ${total.toFixed(2)}`;
    btnAccion.style.display = 'block';
    btnAccion.style.background = '#e3b341';
    btnAccion.style.color = '#000';
    btnAccion.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Pedir al Operador`;
    btnAccion.onclick = solicitarPedido;
}

function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.polera_id !== id);
    actualizarInterfazCarrito();
}

async function solicitarPedido() {
    if (!token) return alert("Inicia sesión primero.");
    const user = JSON.parse(localStorage.getItem('user'));
    const btnAccion = document.getElementById("btn-accion-carrito");

    btnAccion.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Validando...`;
    btnAccion.disabled = true;

    try {
        const res = await fetch(`${URL_API}/pedidos/solicitar`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            },
            body: JSON.stringify({ user_id: user.user_id || user.id, items: carrito })
        });

        const json = await res.json();
        if (!res.ok) throw new Error(json.message || "Error al solicitar pedido");

        alert("Pedido enviado. Espera la confirmación del operador.");
        idPedidoActual = json.pedido_id; 
        btnAccion.disabled = false;
        btnAccion.innerHTML = `<i class="fa-solid fa-clock"></i> Esperando operador...`;

        if (pollingTimeout) clearTimeout(pollingTimeout);
        pollingTimeout = setTimeout(verificarEstadoPedido, 5000);

    } catch (error) {
        console.error("Error al procesar:", error);
        alert("Error: " + error.message);
        btnAccion.disabled = false;
        btnAccion.innerHTML = `<i class="fa-solid fa-paper-plane"></i> Pedir al Operador`;
    }
}

async function verificarEstadoPedido() {
    if (!idPedidoActual) return;
    try {
        const res = await fetch(`${URL_API}/pedidos/estado/${idPedidoActual}`, { 
            headers: { "Authorization": `Bearer ${token}`, "Accept": "application/json" } 
        });
        
        // Si el backend responde con error de límite, posponer el ciclo sin estallar la consola
        if (res.status === 429) {
            pollingTimeout = setTimeout(verificarEstadoPedido, 7000);
            return;
        }

        const json = await res.json();
        const btnAccion = document.getElementById("btn-accion-carrito");

        if (json.estado === 'RECHAZADO') {
            alert(`Pedido DENEGADO.\nMotivo: ${json.motivo}`);
            carrito = []; idPedidoActual = null; actualizarInterfazCarrito();
        } else if (json.estado === 'ACEPTADO') {
            btnAccion.disabled = false;
            btnAccion.style.background = "#2ea44f";
            btnAccion.style.color = "#fff";
            btnAccion.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Comprar Ahora`;
            btnAccion.onclick = abrirCheckoutInteligente;
        } else {
            // Si el pedido sigue "PENDIENTE", agenda la siguiente verificación de forma aislada
            pollingTimeout = setTimeout(verificarEstadoPedido, 5000);
        }
    } catch (e) {
        pollingTimeout = setTimeout(verificarEstadoPedido, 5000);
    }
}

async function abrirCheckoutInteligente() {
    const user = JSON.parse(localStorage.getItem('user'));
    const userId = user.user_id || user.id;
    try {
        const res = await fetch(`${URL_API}/clientes/${userId}`, { headers: { "Authorization": `Bearer ${token}` } });
        const json = await res.json();
        const datos = json.data || json;
        if (res.ok && datos.telefono && datos.telefono !== 'S/N') {
            datosClienteCompletos = true;
            document.getElementById("seccion-datos-cliente").style.display = "none";
            document.getElementById("checkout-telefono").removeAttribute("required");
            document.getElementById("checkout-direccion").removeAttribute("required");
        } else {
            datosClienteCompletos = false;
            document.getElementById("seccion-datos-cliente").style.display = "block";
            document.getElementById("checkout-telefono").setAttribute("required", "true");
            document.getElementById("checkout-direccion").setAttribute("required", "true");
        }
    } catch (e) { }
    document.getElementById("modal-checkout").style.display = "flex";
}

function alternarCamposPago() {
    document.getElementById("campos-qr").style.display = document.getElementById("metodo-pago").value === 'qr' ? 'block' : 'none';
}

async function procesarPago(event) {
    event.preventDefault();
    const user = JSON.parse(localStorage.getItem('user'));
    const userId = user.user_id || user.id;
    const metodoPago = document.getElementById("metodo-pago").value;

    try {
        if (!datosClienteCompletos) {
            const telefono = document.getElementById("checkout-telefono").value;
            const direccion = document.getElementById("checkout-direccion").value;
            if (!/^[67]\d{7}$/.test(telefono)) return alert("El celular debe tener 8 dígitos y empezar con 6 o 7.");

            const resCliente = await fetch(`${URL_API}/clientes`, {
                method: "POST",
                headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
                body: JSON.stringify({ user_id: userId, telefono, direccion, pais_residencia: 'Bolivia' })
            });
            
            if (!resCliente.ok) throw new Error("Error al guardar datos del cliente");
        }

        const resPago = await fetch(`${URL_API}/pedidos/pagar/${idPedidoActual}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
            body: JSON.stringify({ metodo_pago: metodoPago })
        });

        if (!resPago.ok) {
            const errorData = await resPago.json();
            throw new Error(errorData.message || "Error al procesar el pago");
        }

        alert("¡Compra procesada con éxito!");
        document.getElementById("modal-checkout").style.display = "none";
        carrito = []; 
        idPedidoActual = null; 
        actualizarInterfazCarrito(); 
        cargarTienda();

    } catch (error) {
        console.error("Error capturado:", error);
        alert("Hubo un problema: " + error.message);
    }
}

// ==========================================================================
// 👤 GESTIÓN DEL PERFIL DE CLIENTE (CRUD COMPLETO)
// ==========================================================================
async function abrirPerfilModal() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) return alert("Inicia sesión primero.");

    document.getElementById("perfil-nombre").value = user.full_name || user.name || "";
    document.getElementById("perfil-correo").value = user.email || "";

    const userId = user.user_id || user.id;

    // Consultamos si ya tiene registro extendido en la tabla clientes
    try {
        const res = await fetch(`${URL_API}/clientes/${userId}`, {
            headers: { "Authorization": `Bearer ${token}`, "Accept": "application/json" }
        });
        if (res.ok) {
            const json = await res.json();
            const cliente = json.data || json;
            document.getElementById("perfil-telefono").value = (cliente.telefono && cliente.telefono !== 'S/N') ? cliente.telefono : "";
            document.getElementById("perfil-direccion").value = (cliente.direccion && cliente.direccion !== 'S/N') ? cliente.direccion : "";
            document.getElementById("perfil-pais-residencia").value = cliente.pais_residencia || "";
        }
    } catch (err) {
        console.error("Error cargando metadatos de cliente:", err);
    }

    document.getElementById("modal-perfil-cliente").style.display = "flex";
}

function cerrarPerfilModal() {
    document.getElementById("modal-perfil-cliente").style.display = "none";
}

async function actualizarPerfilCliente(event) {
    event.preventDefault();
    const user = JSON.parse(localStorage.getItem('user'));
    const userId = user.user_id || user.id;

    const telefono = document.getElementById("perfil-telefono").value.trim();
    const direccion = document.getElementById("perfil-direccion").value.trim();
    const pais_residencia = document.getElementById("perfil-pais-residencia").value.trim();

    if (!/^[67]\d{7}$/.test(telefono)) {
        return alert("El celular de contacto debe tener exactamente 8 dígitos en Bolivia (Empezar con 6 o 7).");
    }

    try {
        // Ejecuta un método POST o PUT a tu controlador de clientes de Laravel
        const res = await fetch(`${URL_API}/clientes`, {
            method: "POST", 
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
            },
            body: JSON.stringify({
                user_id: userId,
                telefono: telefono,
                direccion: direccion,
                pais_residencia: pais_residencia
            })
        });

        if (res.ok) {
            alert("¡Perfil de envío guardado correctamente!");
            cerrarPerfilModal();
        } else {
            const error = await res.json();
            alert("Error: " + (error.message || "No se pudo actualizar el registro."));
        }
    } catch (e) {
        console.error(e);
        alert("Error de red al intentar conectar con la API.");
    }
}

function cerrarCheckout() {
    const modal = document.getElementById("modal-checkout");
    if (modal) modal.style.display = "none";
}

function cerrarSesion() { 
    if (pollingTimeout) clearTimeout(pollingTimeout);
    localStorage.removeItem('token'); 
    localStorage.removeItem('user'); 
    window.location.reload(); 
}