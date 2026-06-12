const URL_API = "http://127.0.0.1:8000/api";
const token = localStorage.getItem('token');

// Memorias caché globales para evitar peticiones repetitivas (Anti-429)
let cacheInventario = []; 
let pedidosInterval = null; 
let poleraSeleccionadaId = null; // Almacena el ID real elegido en el buscador

const getHeaders = () => ({
    "Authorization": `Bearer ${token}`,
    "Content-Type": "application/json",
    "Accept": "application/json"
});

document.addEventListener("DOMContentLoaded", () => {
    if (!token) window.location.href = "login.html";
    
    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    const emailEl = document.getElementById("user-email");
    if (emailEl) emailEl.textContent = user ? user.email : "Operador";
    
    cambiarPestaña('pedidos');
    
    // Escuchador dinámico para el buscador interno del Modal de Movimientos
    const inputBuscarModal = document.getElementById("buscar-polera-modal");
    if (inputBuscarModal) {
        inputBuscarModal.addEventListener("input", filtrarPolerasEnModal);
    }
});

function cambiarPestaña(pestaña) {
    const secciones = ['sec-pedidos', 'sec-inventario', 'sec-historial'];
    secciones.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });

    const linksMenu = document.querySelectorAll('.sidebar-menu a');
    linksMenu.forEach(link => link.classList.remove('active'));

    if (pedidosInterval) {
        clearInterval(pedidosInterval);
        pedidosInterval = null;
    }

    // Control del buscador de la barra superior (Solo visible en Existencias)
    const contenedorBusqueda = document.getElementById('contenedor-busqueda');
    if (contenedorBusqueda) {
        contenedorBusqueda.style.visibility = (pestaña === 'inventario') ? 'visible' : 'hidden';
    }

    if (pestaña === 'pedidos') {
        document.getElementById('sec-pedidos').style.display = 'block';
        document.querySelector('a[onclick="cambiarPestaña(\'pedidos\')"]').classList.add('active');
        fetchPedidos();
        pedidosInterval = setInterval(fetchPedidos, 5000); 
    } 
    else if (pestaña === 'inventario') {
        document.getElementById('sec-inventario').style.display = 'block';
        document.querySelector('a[onclick="cambiarPestaña(\'inventario\')"]').classList.add('active');
        cargarInventario();
    } 
    else if (pestaña === 'historial') {
        document.getElementById('sec-historial').style.display = 'block';
        document.querySelector('a[onclick="cambiarPestaña(\'historial\')"]').classList.add('active');
        cargarHistorialMovimientos();
    }
}

// --- Lógica de Pedidos ---
async function fetchPedidos() {
    const sec = document.getElementById('sec-pedidos');
    if (!sec || sec.style.display === 'none') return;
    
    try {
        const res = await fetch(`${URL_API}/pedidos/pendientes`, { headers: getHeaders() });
        if (!res.ok) throw new Error("Error en el servidor");
        
        const json = await res.json();
        const container = document.getElementById("lista-pedidos");
        if (!container) return;

        if (!json.data || json.data.length === 0) {
            container.innerHTML = "<p style='color: gray; padding: 15px;'>Sin solicitudes pendientes.</p>";
            return;
        }

        container.innerHTML = "";
        json.data.forEach(p => {
            const items = Array.isArray(p.detalle_items) ? p.detalle_items : JSON.parse(p.detalle_items || "[]");
            let listaHtml = items.map(i => `<li><i class="fa-solid fa-shirt"></i> ${i.cantidad}x ${i.polera_name}</li>`).join("");

            container.innerHTML += `
                <div style="background: #161b22; border: 1px solid #30363d; padding: 15px; border-radius: 8px; margin-bottom: 10px;">
                    <h4 style="color: #58a6ff;"><i class="fa-solid fa-receipt"></i> Pedido #${p.id} - Cliente ID: ${p.user_id}</h4>
                    <ul style="font-size: 13px; color: #8b949e; margin: 10px 0; list-style: none; padding-left: 5px;">${listaHtml}</ul>
                    <div style="display: flex; gap: 10px;">
                        <button onclick="responderPedido(${p.id}, 'ACEPTADO')" style="background: #2ea44f; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer;"><i class="fa-solid fa-check"></i> Aprobar</button>
                        <button onclick="rechazarPedido(${p.id})" style="background: #da3633; color: white; border: none; padding: 8px 15px; border-radius: 5px; cursor: pointer;"><i class="fa-solid fa-xmark"></i> Denegar</button>
                    </div>
                </div>`;
        });
    } catch(e) { console.error("Error al cargar pedidos:", e); }
}

async function responderPedido(id, estado, motivo = null) {
    try {
        const res = await fetch(`${URL_API}/pedidos/responder/${id}`, {
            method: "POST",
            headers: getHeaders(),
            body: JSON.stringify({ estado, motivo_rechazo: motivo })
        });
        if (res.ok) {
            alert("Pedido actualizado correctamente");
            fetchPedidos();
        } else {
            alert("Error al procesar el pedido.");
        }
    } catch(e) { console.error(e); }
}

function rechazarPedido(id) {
    const motivo = prompt("Motivo de denegación:");
    if (motivo) responderPedido(id, 'RECHAZADO', motivo);
}

// --- Lógica de Inventario (Existencias) ---
async function cargarInventario() {
    try {
        const res = await fetch(`${URL_API}/poleras`, { headers: getHeaders() });
        if (!res.ok) throw new Error("Error al obtener poleras");
        
        const json = await res.json();
        cacheInventario = json.data || []; 
        renderizarTablaInventario(cacheInventario);
    } catch(e) { console.error("Error en inventario:", e); }
}

function renderizarTablaInventario(lista) {
    const tbody = document.getElementById("tabla-inventario");
    if (!tbody) return;
    
    tbody.innerHTML = "";
    if (lista.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:gray;">No se encontraron existencias.</td></tr>`;
        return;
    }

    lista.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td>${p.polera_id}</td>
                <td><strong>${p.polera_name || 'Sin Nombre'}</strong></td>
                <td>${p.numero_polera || 'N/A'}</td>
                <td><span class="badge-tipo">${p.polera_type || 'General'}</span></td>
                <td>Bs. ${parseFloat(p.price).toFixed(2)}</td>
                <td style="font-weight:bold; color: ${p.stock_actual <= p.stock_minimo ? '#ff4141' : '#00ff87'}">${p.stock_actual} U.</td>
                <td>${p.stock_minimo || 0} U.</td>
            </tr>`;
    });
}

function filtrarExistencias() {
    const query = document.getElementById('inputBuscarExistencias').value.toLowerCase();
    const filtrados = cacheInventario.filter(p => {
        return (p.polera_name || "").toLowerCase().includes(query) || 
               (p.polera_id || "").toString().includes(query);
    });
    renderizarTablaInventario(filtrados);
}

// --- Lógica de Historial de Movimientos ---
async function cargarHistorialMovimientos() {
    try {
        const res = await fetch(`${URL_API}/movimientos`, { headers: getHeaders() });
        const json = await res.json();
        const tbody = document.getElementById("tabla-historial");
        if (!tbody) return;

        tbody.innerHTML = "";
        (json.data || []).forEach(m => {
            const prenda = cacheInventario.find(x => x.polera_id === m.polera_id);
            const nombrePrenda = prenda ? prenda.polera_name : `ID: ${m.polera_id}`;

            tbody.innerHTML += `
                <tr>
                    <td>#${m.movement_id}</td>
                    <td><strong>${nombrePrenda}</strong></td>
                    <td style="font-weight:bold; color:${m.quantity > 0 ? '#00ff87' : '#ff4141'}">
                        ${m.quantity > 0 ? '+' : ''}${m.quantity} U.
                    </td>
                    <td>Bs. ${parseFloat(m.purchase_price || 0).toFixed(2)}</td>
                    <td>Bs. ${parseFloat(m.sale_price || 0).toFixed(2)}</td>
                    <td>ID Usr: ${m.user_id}</td>
                </tr>`;
        });
    } catch(e) { console.error(e); }
}

// ==========================================================================
// 🚀 MOTOR DEL BUSCADOR INTEGRADO EN EL MODAL DE MOVIMIENTOS
// ==========================================================================
async function abrirMovimientoModal() {
    document.getElementById('modalMovimiento').style.display = 'flex';
    document.getElementById('buscar-polera-modal').value = "";
    document.getElementById('lista-poleras-modal').innerHTML = "";
    document.getElementById('form-movimiento').reset();
    poleraSeleccionadaId = null; 

    if (cacheInventario.length === 0) {
        try {
            const res = await fetch(`${URL_API}/poleras`, { headers: getHeaders() });
            const json = await res.json();
            cacheInventario = json.data || [];
        } catch (e) { console.error(e); }
    }
}

function cerrarMovimientoModal() { 
    document.getElementById('modalMovimiento').style.display = 'none'; 
}

function filtrarPolerasEnModal() {
    const query = document.getElementById("buscar-polera-modal").value.toLowerCase();
    const contenedorLista = document.getElementById("lista-poleras-modal");
    
    if (!query) {
        contenedorLista.innerHTML = "";
        return;
    }

    const filtradas = cacheInventario.filter(p => 
        (p.polera_name || "").toLowerCase().includes(query) || 
        (p.polera_id || "").toString().includes(query)
    );

    contenedorLista.innerHTML = "";
    filtradas.slice(0, 5).forEach(p => { 
        const item = document.createElement("div");
        item.className = "item-autocomplete-modal";
        item.innerHTML = `<span>#${p.polera_id} - ${p.polera_name}</span> <small>(Stock: ${p.stock_actual})</small>`;
        item.onclick = () => {
            document.getElementById("buscar-polera-modal").value = `#${p.polera_id} - ${p.polera_name}`;
            poleraSeleccionadaId = p.polera_id; 
            contenedorLista.innerHTML = ""; 
        };
        contenedorLista.appendChild(item);
    });
}

// ==========================================================================
// 🛡️ ENVIAR Y VALIDAR TRANSACCIONES (CERO NEGATIVOS)
// ==========================================================================
async function guardarMovimiento(event) {
    event.preventDefault(); 

    if (!poleraSeleccionadaId) {
        alert("Por favor, busca y selecciona una polera válida del listado desplegable.");
        return;
    }

    const cantidad = parseInt(document.getElementById("mov-cantidad").value);
    const pCompra = parseFloat(document.getElementById("mov-pcompra").value);
    const pVenta = parseFloat(document.getElementById("mov-pventa").value);

    if (isNaN(cantidad) || cantidad === 0) {
        alert("La cantidad debe ser un número entero diferente de cero (positivo para Entradas, negativo para Salidas).");
        return;
    }
    if (isNaN(pCompra) || pCompra < 0 || isNaN(pVenta) || pVenta < 0) {
        alert("Los precios de compra y venta no pueden ser números negativos.");
        return;
    }

    try {
        const res = await fetch(`${URL_API}/movimientos`, {
            method: "POST",
            headers: getHeaders(),
            body: JSON.stringify({
                polera_id: poleraSeleccionadaId,
                quantity: cantidad,
                purchase_price: pCompra,
                sale_price: pVenta
            })
        });

        if (res.ok) {
            alert("Movimiento de inventario asentado con éxito.");
            cerrarMovimientoModal();
            if (document.getElementById('sec-inventario').style.display === 'block') cargarInventario();
            if (document.getElementById('sec-historial').style.display === 'block') cargarHistorialMovimientos();
        } else {
            const errData = await res.json();
            alert(`Error del servidor: ${errData.message || 'No se pudo procesar la transacción.'}`);
        }
    } catch (e) {
        console.error("Error al registrar movimiento:", e);
        alert("Error de conexión con el servidor.");
    }
}

// ==========================================================================
// 👤 LÓGICA DE CONTROL DEL PERFIL DEL OPERADOR
// ==========================================================================
// ==========================================================================
// 👤 GESTIÓN DEL PERFIL (FORZADO SEGURO)
// ==========================================================================
function abrirPerfilModal() {
    console.log("¡Click detectado en el botón Perfil!"); // Verificación en consola F12

    const modal = document.getElementById("modalPerfil");
    if (!modal) {
        console.error("ERROR: No se encontró ningún elemento con id='modalPerfil' en el HTML.");
        alert("Error interno: El modal de perfil no existe en el documento.");
        return;
    }

    const userStr = localStorage.getItem('user');
    const user = userStr ? JSON.parse(userStr) : null;
    console.log("Datos de usuario recuperados:", user);

    const inputNombre = document.getElementById("perfil-nombre");
    const inputCorreo = document.getElementById("perfil-correo");

    // Rellenar datos si existen los campos
    if (user) {
        if (inputNombre) inputNombre.value = user.full_name || user.name || user.nombre || "";
        if (inputCorreo) inputCorreo.value = user.email || "";
    }

    // Forzamos la visibilidad por encima de cualquier CSS que lo esté tapando
    modal.style.setProperty("display", "flex", "important");
}

function cerrarPerfilModal() {
    const modal = document.getElementById("modalPerfil");
    if (modal) {
        modal.style.display = "none";
    }
}

// Guardar los datos en la base de datos
async function actualizarPerfil(event) {
    event.preventDefault(); 

    const userStr = localStorage.getItem('user');
    let user = userStr ? JSON.parse(userStr) : null;
    const userId = user ? (user.user_id || user.id) : null;

    if (!userId) {
        alert("No hay sesión activa.");
        return;
    }

    const nuevoNombre = document.getElementById("perfil-nombre").value.trim();
    const nuevoCorreo = document.getElementById("perfil-correo").value.trim();

    try {
        const res = await fetch(`${URL_API}/usuarios/${userId}`, {
            method: "PUT", 
            headers: getHeaders(),
            body: JSON.stringify({
                full_name: nuevoNombre,
                email: nuevoCorreo
            })
        });

        if (res.ok) {
            alert("¡Perfil actualizado con éxito!");
            
            // Actualizar LocalStorage
            user.full_name = nuevoNombre;
            user.email = nuevoCorreo;
            localStorage.setItem('user', JSON.stringify(user));

            // Actualizar interfaz superior
            const emailEl = document.getElementById("user-email");
            if (emailEl) emailEl.textContent = nuevoCorreo;

            cerrarPerfilModal();
        } else {
            const errData = await res.json();
            alert(`Error: ${errData.message || 'No se pudo guardar.'}`);
        }
    } catch (e) {
        console.error(e);
        alert("Error de conexión.");
    }
}

function cerrarPerfilModal() {
    document.getElementById("modalPerfil").style.display = "none";
}

// --- Sesión ---
function cerrarSesion() { 
    if (pedidosInterval) clearInterval(pedidosInterval);
    localStorage.removeItem('token'); 
    localStorage.removeItem('user'); 
    window.location.href = "login.html"; 
}