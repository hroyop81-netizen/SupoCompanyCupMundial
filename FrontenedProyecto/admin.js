const URL_API = "http://127.0.0.1:8000/api";
const token = localStorage.getItem('token');

let cachePoleras = [];
let cachePaises = [];
let cacheCategorias = [];
let buscandoParaFiltroLateral = false;

document.addEventListener("DOMContentLoaded", () => {
    if (!token) {
        alert("Sesión no válida. Regresa al Login.");
        window.location.href = "login.html";
        return;
    }

    const usuarioLogueado = JSON.parse(localStorage.getItem('user'));
    if (usuarioLogueado) {
        document.getElementById("user-email").textContent = usuarioLogueado.email;
        document.getElementById("prof-name").value = usuarioLogueado.full_name || usuarioLogueado.name || "";
        document.getElementById("prof-email").value = usuarioLogueado.email || "";
        if (usuarioLogueado.full_name || usuarioLogueado.name) {
            document.getElementById("admin-badge-name").textContent = (usuarioLogueado.full_name || usuarioLogueado.name).toUpperCase();
        }
    }

    cargarUsuarios();
    cargarPaisesDesdeAPI();
    cargarCategoriasDesdeAPI();
    cargarPolerasAdmin();
});

// ==========================================
// FUNCIONES GLOBALES DE NAVEGACIÓN Y MODALES
// ==========================================
function cambiarSeccion(idSeccion) {
    const secciones = ['sec-usuarios', 'sec-poleras', 'sec-paises', 'sec-categorias', 'sec-perfil'];
    secciones.forEach(sec => {
        const el = document.getElementById(sec);
        if (el) el.style.display = (sec === idSeccion) ? 'block' : 'none';
    });
    const links = ['lnk-usuarios', 'lnk-poleras', 'lnk-paises', 'lnk-categorias', 'lnk-perfil'];
    links.forEach(lnk => {
        const el = document.getElementById(lnk);
        if (el) el.classList.remove('active');
    });
    const lnkActivo = idSeccion.replace('sec-', 'lnk-');
    if (document.getElementById(lnkActivo)) document.getElementById(lnkActivo).classList.add('active');
}

// MODALES USUARIOS
function abrirUserModal() { document.getElementById("modalUser").style.display = "flex"; }
function cerrarUserModal() {
    document.getElementById("modalUser").style.display = "none";
    document.getElementById("mu-id").value = "";
    document.getElementById("mu-name").value = "";
    document.getElementById("mu-email").value = "";
    document.getElementById("mu-pass").value = "";
    document.getElementById("wrapper-mu-pass").style.display = "block";
    document.getElementById("user-modal-title").textContent = "Registrar Colaborador";
}

// MODALES POLERAS
function abrirPoleraModal() { document.getElementById("modalPolera").style.display = "flex"; }
function cerrarPoleraModal() {
    document.getElementById("modalPolera").style.display = "none";
    document.getElementById("mp-id").value = "";
    document.getElementById("mp-name").value = "";
    document.getElementById("mp-num").value = "";
    document.getElementById("mp-type").value = "";
    document.getElementById("mp-price").value = "";
    document.getElementById("mp-stock").value = "";
    document.getElementById("mp-min").value = "5";
    document.getElementById("mp-pais-id").value = "";
    document.getElementById("mp-pais-nombre").value = "";
    document.getElementById("txt-imagen-polera").value = "";
    document.getElementById("preview-contenedor").style.display = "none";
    document.getElementById("polera-modal-title").textContent = "Nueva Prenda Deportiva";
}

// MODALES PAÍSES
function abrirPaisFormModal() { document.getElementById("modalFormPais").style.display = "flex"; }
function cerrarPaisFormModal() {
    document.getElementById("modalFormPais").style.display = "none";
    document.getElementById("form-pais-id").value = "";
    document.getElementById("form-pais-nombre").value = "";
    document.getElementById("pais-modal-title").textContent = "Registrar País";
}

// MODALES CATEGORÍAS
function abrirCatFormModal() { document.getElementById("modalFormCat").style.display = "flex"; }
function cerrarCatFormModal() {
    document.getElementById("modalFormCat").style.display = "none";
    document.getElementById("form-cat-id").value = "";
    document.getElementById("form-cat-nombre").value = "";
    document.getElementById("cat-modal-title").textContent = "Registrar Categoría";
}

// ==========================================
// CRUD DE USUARIOS
// ==========================================
async function cargarUsuarios() {
    try {
        const response = await fetch(`${URL_API}/usuarios`, {
            headers: { "Authorization": `Bearer ${token}`, "Accept": "application/json" }
        });
        const respuesta = await response.json();
        const tabla = document.getElementById("tabla-usuarios");
        if (!tabla) return;
        tabla.innerHTML = "";

        const lista = respuesta.data || respuesta;
        if (lista && lista.length > 0) {
            lista.forEach(u => {
                const uid = u.id || u.user_id;
                const nombre = u.name || u.full_name || u.nombre || 'Sin nombre';
                const fila = document.createElement("tr");
                fila.innerHTML = `
                    <td><strong>${uid}</strong></td>
                    <td>${nombre}</td>
                    <td>${u.email}</td>
                    <td><span class="user-badge" style="background: rgba(255,255,255,0.05); color:white;">Rol ${u.role_id}</span></td>
                    <td>
                        <button class="btn-action btn-primary" onclick="prepararEditarUsuario(${uid}, '${nombre}', '${u.email}', ${u.role_id})"><i class="fa-solid fa-pen-to-square"></i></button>
                        <button class="btn-action btn-danger" onclick="eliminarUsuario(${uid})"><i class="fa-solid fa-trash"></i></button>
                    </td>
                `;
                tabla.appendChild(fila);
            });
        }
    } catch (error) { console.error(error); }
}

async function cargarRoles(rolIdSeleccionado = null) {
    const select = document.getElementById('mu-role');
    if (!select) return;
    try {
        const response = await fetch(`${URL_API}/roles`, {
            headers: { "Authorization": `Bearer ${token}`, "Accept": "application/json" }
        });
        const roles = await response.json();
        select.innerHTML = '<option value="">Seleccione un rol...</option>';
        roles.forEach(rol => {
            const option = document.createElement('option');
            option.value = rol.role_id;
            option.textContent = rol.role_name;
            if (rolIdSeleccionado && rol.role_id == rolIdSeleccionado) option.selected = true;
            select.appendChild(option);
        });
    } catch (error) { console.error("Error roles:", error); }
}

async function prepararEditarUsuario(id, name, email, role_id) {
    document.getElementById("user-modal-title").textContent = "Modificar Usuario";
    document.getElementById("mu-id").value = id;
    document.getElementById("mu-name").value = name;
    document.getElementById("mu-email").value = email;
    document.getElementById("wrapper-mu-pass").style.display = "none";
    await cargarRoles(role_id);
    abrirUserModal();
}

async function guardarUsuario() {
    const id = document.getElementById("mu-id").value;
    const full_name = document.getElementById("mu-name").value.trim();
    const email = document.getElementById("mu-email").value.trim();
    const role_id = document.getElementById("mu-role").value;
    const payload = { full_name, email, role_id };
    let url = `${URL_API}/usuarios`;
    let method = "POST";
    if (id) { url = `${URL_API}/usuarios/${id}`; method = "PUT"; }
    else { payload.password = document.getElementById("mu-pass").value.trim(); }

    try {
        const response = await fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}`, "Accept": "application/json" },
            body: JSON.stringify(payload)
        });
        if (response.ok) { cerrarUserModal(); cargarUsuarios(); }
    } catch (error) { console.error(error); }
}

async function eliminarUsuario(id) {
    if (confirm(`¿Eliminar usuario #${id}?`)) {
        await fetch(`${URL_API}/usuarios/${id}`, { method: "DELETE", headers: { "Authorization": `Bearer ${token}` } });
        cargarUsuarios();
    }
}

// ==========================================
// CRUD DE PAÍSES
// ==========================================
async function cargarPaisesDesdeAPI() {
    try {
        const response = await fetch(`${URL_API}/paises`, {
            headers: { "Accept": "application/json", "Authorization": `Bearer ${token}` }
        });
        const respuesta = await response.json();
        cachePaises = respuesta.data || respuesta;
        renderizarTablaPaisesCRUD();
        cargarPaisesDesdeAPI();
    } catch (error) { console.error("Error países:", error); }
}

function renderizarTablaPaisesCRUD() {
    const tbody = document.getElementById("tabla-admin-paises");
    if (!tbody) return;
    tbody.innerHTML = "";
    cachePaises.forEach(p => {
        const pid = p.pais_id || p.id;
        const pnombre = p.pais_name || p.nombre || p.name;
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td><strong>${pid}</strong></td>
            <td>📍 ${pnombre}</td>
            <td>
                <button class="btn-action btn-primary" style="padding: 5px 10px;" onclick="prepararEditarPais(${pid}, '${pnombre}')"><i class="fa-solid fa-pen-to-square"></i></button>
                <button class="btn-action btn-danger" style="padding: 5px 10px;" onclick="eliminarPais(${pid})"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(fila);
    });
}

function prepararEditarPais(id, nombre) {
    document.getElementById("pais-modal-title").textContent = "Modificar País";
    document.getElementById("form-pais-id").value = id;
    document.getElementById("form-pais-nombre").value = nombre;
    abrirPaisFormModal();
}

async function guardarPais() {
    // 1. Capturamos los valores de los inputs directamente al presionar el botón
    const inputPais = document.getElementById('form-pais-nombre');
    const inputIso = document.getElementById('input_codigo_iso');

    // Validación extra en el frontend por si acaso
    if (!inputPais || !inputPais.value.trim()) {
        alert("Por favor, ingresa el nombre del país.");
        return;
    }

    const datos = {
        pais_name: inputPais.value.trim(),
        codigo_iso: inputIso ? inputIso.value.trim() : null
    };

    // 2. Hacemos la petición POST de inmediato
    fetch('http://127.0.0.1:8000/api/paises', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json' 
        },
        body: JSON.stringify(datos)
    })
    .then(response => response.json())
    .then(data => {
        if (data.status) {
            alert(data.message);
            // Aquí puedes cerrar el modal y recargar la lista si tienes las funciones listas
            // ej: bootstrap.Modal.getInstance(document.getElementById('tuModal')).hide();
        } else {
            // Si Laravel encuentra un error de validación (422), aquí te dirá el motivo
            console.error("Errores de validación:", data.errors);
            alert("Error: " + Object.values(data.errors).join("\n"));
        }
    })
    .catch(error => {
        console.error("Error en la petición:", error);
        alert("Ocurrió un error al conectar con el servidor.");
    });
}

async function eliminarPais(id) {
    if (confirm("¿Eliminar este país? Se pueden desvincular poleras asociadas.")) {
        try {
            await fetch(`${URL_API}/paises/${id}`, {
                method: "DELETE",
                headers: { "Authorization": `Bearer ${token}` }
            });
            await cargarPaisesDesdeAPI();
            cargarPolerasAdmin();
        } catch (e) { console.error(e); }
    }
}

// ==========================================
// CRUD DE CATEGORÍAS
// ==========================================
async function cargarCategoriasDesdeAPI() {
    try {
        const response = await fetch(`${URL_API}/categorias`, {
            headers: { "Accept": "application/json", "Authorization": `Bearer ${token}` }
        });
        const respuesta = await response.json();
        cacheCategorias = respuesta.data || respuesta;

        renderizarTablaCategoriasCRUD();
        actualizarSelectoresCategoriasHTML();
    } catch (error) { console.error("Error categorias:", error); }
}

function renderizarTablaCategoriasCRUD() {
    const tbody = document.getElementById("tabla-admin-categorias");
    if (!tbody) return;
    tbody.innerHTML = "";
    cacheCategorias.forEach(c => {
        const cid = c.category_id || c.id_categoria || c.id;
        const cnombre = c.category_name || c.nombre || c.name;
        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td><strong>${cid}</strong></td>
            <td style="color:var(--oro-trofeo); font-weight:bold;">🏆 ${cnombre}</td>
            <td>
                <button class="btn-action btn-primary" style="padding: 5px 10px;" onclick="prepararEditarCat(${cid}, '${cnombre}')"><i class="fa-solid fa-pen-to-square"></i></button>
                <button class="btn-action btn-danger" style="padding: 5px 10px;" onclick="eliminarCat(${cid})"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(fila);
    });
}

function actualizarSelectoresCategoriasHTML() {
    const selectModal = document.getElementById("mp-cat");
    if (selectModal) {
        selectModal.innerHTML = "";
        cacheCategorias.forEach(c => {
            const cid = c.category_id || c.id_categoria || c.id;
            const cnombre = c.category_name || c.nombre || c.name;
            const opt = document.createElement("option");
            opt.value = cid;
            opt.textContent = cnombre;
            selectModal.appendChild(opt);
        });
    }

    const selectFiltro = document.getElementById("filtro-categoria");
    if (selectFiltro) {
        selectFiltro.innerHTML = '<option value="TODOS">🌍 Ver Todos los Mundiales</option>';
        cacheCategorias.forEach(c => {
            const cid = c.category_id || c.id_categoria || c.id;
            const cnombre = c.category_name || c.nombre || c.name;
            const opt = document.createElement("option");
            opt.value = cid;
            opt.textContent = "🏆 " + cnombre;
            selectFiltro.appendChild(opt);
        });
    }
}

function prepararEditarCat(id, nombre) {
    document.getElementById("cat-modal-title").textContent = "Modificar Categoría";
    document.getElementById("form-cat-id").value = id;
    document.getElementById("form-cat-nombre").value = nombre;
    abrirCatFormModal();
}

async function guardarCategoria() {
    const id = document.getElementById("form-cat-id").value;
    const nombre = document.getElementById("form-cat-nombre").value.trim();
    if (!nombre) return alert("Ingresa un nombre.");

    const payload = { category_name: nombre, nombre: nombre };
    let url = `${URL_API}/categorias`;
    let method = "POST";

    if (id) { url = `${URL_API}/categorias/${id}`; method = "PUT"; }

    try {
        const response = await fetch(url, {
            method: method,
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}`, "Accept": "application/json" },
            body: JSON.stringify(payload)
        });
        if (response.ok) {
            cerrarCatFormModal();
            await cargarCategoriasDesdeAPI();
            cargarPolerasAdmin();
        }
    } catch (e) { console.error(e); }
}

async function eliminarCat(id) {
    if (confirm("¿Eliminar esta categoría permanentemente?")) {
        try {
            await fetch(`${URL_API}/categorias/${id}`, {
                method: "DELETE",
                headers: { "Authorization": `Bearer ${token}` }
            });
            await cargarCategoriasDesdeAPI();
            cargarPolerasAdmin();
        } catch (e) { console.error(e); }
    }
}

// ==========================================
// MODAL AUXILIAR: BUSCADOR COMPARTIDO DE PAÍSES
// ==========================================
function abrirBuscadorPaises(esParaFiltroLateral = false) {
    buscandoParaFiltroLateral = esParaFiltroLateral;
    document.getElementById("modalBuscadorPais").style.display = "flex";
    document.getElementById("txt-buscar-pais").value = "";

    if (buscandoParaFiltroLateral) {
        document.getElementById("buscador-pais-titulo").textContent = "Filtrar por País del Mundial";
        const valorCat = document.getElementById("filtro-categoria").value;
        const paisesFiltradosMenu = [];
        cachePoleras.forEach(p => {
            if (Number(p.category_id || p.id_categoria) === Number(valorCat)) {
                const pId = p.pais_id || p.id_pais;
                const paisObj = cachePaises.find(item => Number(item.pais_id || item.id) === Number(pId));
                if (pId && paisObj && !paisesFiltradosMenu.some(x => x.id === pId)) {
                    paisesFiltradosMenu.push({ id: pId, nombre: paisObj.pais_name || paisObj.nombre });
                }
            }
        });
        renderizarListaPaises(paisesFiltradosMenu);
    } else {
        document.getElementById("buscador-pais-titulo").textContent = "Buscar y Seleccionar País";
        const transformados = cachePaises.map(x => ({ id: x.pais_id || x.id, nombre: x.pais_name || x.nombre }));
        renderizarListaPaises(transformados);
    }
    setTimeout(() => { document.getElementById("txt-buscar-pais").focus(); }, 50);
}

function renderizarListaPaises(lista) {
    const contenedor = document.getElementById("lista-paises-busqueda");
    if (!contenedor) return;
    contenedor.innerHTML = "";

    if (buscandoParaFiltroLateral) {
        const divTodos = document.createElement("div");
        divTodos.style.padding = "10px 15px"; divTodos.style.cursor = "pointer"; divTodos.style.borderBottom = "1px solid rgba(255,255,255,0.05)";
        divTodos.innerHTML = `<span style="color: #2ecc71; font-weight: bold;">📍 Ver Todos los Países</span>`;
        divTodos.onclick = () => {
            document.getElementById("filtro-pais-id").value = "TODOS";
            document.getElementById("filtro-pais-nombre").value = "📍 Todos los países";
            cerrarBuscadorPaises();
            aplicarFiltroCombinado();
        };
        contenedor.appendChild(divTodos);
    }

    if (lista && lista.length > 0) {
        lista.forEach(pais => {
            const div = document.createElement("div");
            div.style.padding = "10px 15px"; div.style.cursor = "pointer"; div.style.borderBottom = "1px solid rgba(255,255,255,0.05)";
            div.innerHTML = `<span style="color: white;">📍 ${pais.nombre}</span>`;

            div.onmouseenter = () => div.style.background = "rgba(255,255,255,0.08)";
            div.onmouseleave = () => div.style.background = "transparent";

            div.onclick = () => {
                if (buscandoParaFiltroLateral) {
                    document.getElementById("filtro-pais-id").value = pais.id;
                    document.getElementById("filtro-pais-nombre").value = "📍 " + pais.nombre;
                    aplicarFiltroCombinado();
                } else {
                    document.getElementById("mp-pais-id").value = pais.id;
                    document.getElementById("mp-pais-nombre").value = pais.nombre;
                }
                cerrarBuscadorPaises();
            };
            contenedor.appendChild(div);
        });
    }
}

function filtrarListaPaises() {
    const texto = document.getElementById("txt-buscar-pais").value.toLowerCase().trim();
    if (buscandoParaFiltroLateral) {
        const valorCat = document.getElementById("filtro-categoria").value;
        const filtrados = [];
        cachePoleras.forEach(p => {
            if (Number(p.category_id || p.id_categoria) === Number(valorCat)) {
                const pId = p.pais_id || p.id_pais;
                const paisObj = cachePaises.find(item => Number(item.pais_id || item.id) === Number(pId));
                if (pId && paisObj) {
                    const nombrePais = (paisObj.pais_name || paisObj.nombre || "").toLowerCase();
                    if (nombrePais.includes(texto) && !filtrados.some(x => x.id === pId)) {
                        filtrados.push({ id: pId, nombre: paisObj.pais_name || paisObj.nombre });
                    }
                }
            }
        });
        renderizarListaPaises(filtrados);
    } else {
        const filtrados = cachePaises.filter(p => (p.pais_name || p.nombre || "").toLowerCase().includes(texto)).map(x => ({ id: x.pais_id || x.id, nombre: x.pais_name || x.nombre }));
        renderizarListaPaises(filtrados);
    }
}

// ==========================================
// CRUD DE PRODUCTOS (POLERAS)
// ==========================================
async function cargarPolerasAdmin() {
    try {
        const response = await fetch(`${URL_API}/poleras`, {
            headers: { "Accept": "application/json", "Authorization": `Bearer ${token}` }
        });
        const respuesta = await response.json();
        cachePoleras = respuesta.data || respuesta;
        renderizarTablaPoleras(cachePoleras);
        actualizarFiltrosCascada();
    } catch (error) { console.error(error); }
}

function renderizarTablaPoleras(lista) {
    const tbody = document.getElementById("tabla-admin-poleras");
    if (!tbody) return;
    tbody.innerHTML = "";

    if (lista && lista.length > 0) {
        lista.forEach((p, index) => {
            const pid = p.polera_id || p.id;
            const catId = p.category_id || p.id_categoria;
            const catObj = cacheCategorias.find(c => Number(c.category_id || c.id_categoria || c.id) === Number(catId));
            const catName = catObj ? (catObj.category_name || catObj.nombre) : `ID: ${catId}`;

            const fila = document.createElement("tr");
            fila.innerHTML = `
                <td><strong>${pid}</strong></td>
                <td><i class="fa-solid fa-shirt" style="color:#2ecc71; margin-right:8px;"></i>${p.polera_name}</td>
                <td><span style="background:rgba(0,0,0,0.4); padding:3px 8px; border-radius:4px;">#${p.numero_polera}</span></td>
                <td style="color: var(--oro-trofeo); font-weight:bold;">${catName}</td>
                <td>Bs. ${parseFloat(p.price || p.precio).toFixed(2)}</td>
                <td style="color: ${(p.stock_actual || p.stock) <= (p.stock_minimo || 5) ? '#ff4d4d' : 'white'}">${p.stock_actual || p.stock} Unidades</td>
                <td>
                    <button class="btn-action btn-primary" style="padding: 5px 10px;" onclick="prepararEditarPolera(${index})"><i class="fa-solid fa-square-pen"></i></button>
                    <button class="btn-action btn-danger" style="padding: 5px 10px;" onclick="eliminarPolera(${pid})"><i class="fa-solid fa-trash-can"></i></button>
                </td>
            `;
            tbody.appendChild(fila);
        });
    } else {
        tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color: #a3b3bc; padding: 20px;">No hay poleras que coincidan.</td></tr>`;
    }
}

function actualizarFiltrosCascada() {
    const valorCategoria = document.getElementById("filtro-categoria").value;
    const btnFiltroPais = document.getElementById("btn-activar-filtro-pais");
    if (!btnFiltroPais) return;

    document.getElementById("filtro-pais-id").value = "TODOS";
    document.getElementById("filtro-pais-nombre").value = "📍 Todos los países";

    if (valorCategoria === "TODOS") {
        btnFiltroPais.disabled = true;
        btnFiltroPais.style.opacity = "0.5";
        renderizarTablaPoleras(cachePoleras);
        return;
    }

    btnFiltroPais.disabled = false;
    btnFiltroPais.style.opacity = "1";
    aplicarFiltroCombinado();
}

function aplicarFiltroCombinado() {
    cambiarSeccion('sec-poleras');
    const valorCategoria = document.getElementById("filtro-categoria").value;
    const valorPais = document.getElementById("filtro-pais-id").value;

    let filtradas = cachePoleras;

    if (valorCategoria !== "TODOS") {
        filtradas = filtradas.filter(p => Number(p.category_id || p.id_categoria) === Number(valorCategoria));
    }

    if (valorPais !== "TODOS") {
        filtradas = filtradas.filter(p => Number(p.pais_id || p.id_pais) === Number(valorPais));
    }

    renderizarTablaPoleras(filtradas);
}

function prepararEditarPolera(index) {
    const p = cachePoleras[index];
    if (!p) return;

    document.getElementById("polera-modal-title").textContent = "Editar Atributos de Prenda";
    document.getElementById("mp-id").value = p.polera_id || p.id;
    document.getElementById("mp-name").value = p.polera_name;
    document.getElementById("mp-num").value = p.numero_polera;
    document.getElementById("mp-type").value = p.polera_type || p.tipo || "";
    document.getElementById("mp-price").value = p.price || p.precio;
    document.getElementById("mp-stock").value = p.stock_actual || p.stock;
    document.getElementById("mp-min").value = p.stock_minimo || 5;
    document.getElementById("mp-cat").value = p.category_id || p.id_categoria || "";

    const paisIdActual = p.pais_id || p.id_pais || "";
    document.getElementById("mp-pais-id").value = paisIdActual;

    const paisExistente = cachePaises.find(item => Number(item.pais_id || item.id) === Number(paisIdActual));
    let nombreLegible = p.pais_name || "";
    if (p.pais && p.pais.pais_name) nombreLegible = p.pais.pais_name;
    else if (paisExistente) nombreLegible = paisExistente.pais_name || paisExistente.nombre;

    document.getElementById("mp-pais-nombre").value = nombreLegible || ("ID: " + paisIdActual);

    document.getElementById("txt-imagen-polera").value = "";
    document.getElementById("preview-contenedor").style.display = "none";

    abrirPoleraModal();
}

async function guardarPolera() {
    const id = document.getElementById("mp-id").value;
    const pais_id = document.getElementById("mp-pais-id").value;

    if (!pais_id) return alert("Selecciona un país.");

    const formData = new FormData();
    formData.append("polera_name", document.getElementById("mp-name").value.trim());
    formData.append("numero_polera", document.getElementById("mp-num").value);
    formData.append("polera_type", document.getElementById("mp-type").value.trim());
    formData.append("price", document.getElementById("mp-price").value);
    formData.append("stock_actual", document.getElementById("mp-stock").value);
    formData.append("stock_minimo", document.getElementById("mp-min").value || 0);
    formData.append("category_id", document.getElementById("mp-cat").value);
    formData.append("pais_id", pais_id);

    // Adjuntar archivo si existe
    const inputImagen = document.getElementById("txt-imagen-polera");
    if (inputImagen && inputImagen.files.length > 0) {
        formData.append("imagen", inputImagen.files[0]);
    }

    // Configuración de la petición
    let url = id ? `${URL_API}/poleras/${id}` : `${URL_API}/poleras`;
    
    // Si es edición, indicamos a Laravel que debe comportarse como PUT
    if (id) {
        formData.append("_method", "PUT");
    }

    try {
        const response = await fetch(url, {
            method: "POST", // Se usa POST para que FormData procese bien el archivo
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json"
                // IMPORTANTE: No definir Content-Type aquí
            },
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            cerrarPoleraModal();
            document.getElementById("filtro-categoria").value = "TODOS";
            cargarPolerasAdmin();
            alert(data.message || "Operación realizada con éxito.");
        } else if (response.status === 422) {
            // Mostrar errores detallados de validación
            let errorMsg = "Error de validación:\n";
            if (data.errors) {
                errorMsg += Object.values(data.errors).flat().join('\n');
            } else {
                errorMsg += data.message;
            }
            alert(errorMsg);
        } else {
            alert("Error: " + (data.message || "Algo salió mal al procesar la prenda."));
        }
    } catch (e) {
        console.error("Error en la petición:", e);
        alert("Error de conexión con el servidor.");
    }
}

async function eliminarPolera(id) {
    if (confirm("¿Dar de baja este producto del almacén?")) {
        try {
            const response = await fetch(`${URL_API}/poleras/${id}`, {
                method: "DELETE",
                headers: { "Authorization": `Bearer ${token}` }
            });
            if (response.ok) {
                document.getElementById("filtro-categoria").value = "TODOS";
                cargarPolerasAdmin();
            }
        } catch (e) { console.error(e); }
    }
}

// ==========================================
// EDICIÓN DE PERFIL DEL ADMINISTRADOR
// ==========================================
async function actualizarMisDatosAdmin() {
    const name = document.getElementById("prof-name").value.trim();
    const email = document.getElementById("prof-email").value.trim();
    const password = document.getElementById("prof-pass").value.trim();

    const userObj = JSON.parse(localStorage.getItem('user'));
    const uid = userObj.id || userObj.user_id;

    const payload = { full_name: name, email, role_id: userObj.role_id };
    if (password.length > 0) payload.password = password;

    try {
        const response = await fetch(`${URL_API}/usuarios/${uid}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}`, "Accept": "application/json" },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            alert("¡Perfil modificado!");
            userObj.full_name = name; userObj.name = name; userObj.email = email;
            localStorage.setItem('user', JSON.stringify(userObj));
            document.getElementById("user-email").textContent = email;
            document.getElementById("admin-badge-name").textContent = name.toUpperCase();
            document.getElementById("prof-pass").value = "";
        }
    } catch (error) { console.error(error); }
}

window.cerrarSesion = function () {
    localStorage.clear();
    window.location.href = "login.html";
};

// PREVISUALIZACIÓN DE IMÁGENES
function previsualizarImagen(input) {
    const img = document.getElementById("img-preview");

    if (input.files && input.files[0]) {
        const reader = new FileReader();

        reader.onload = function (e) {
            img.src = e.target.result;
            img.style.visibility = "visible";
            // Corrección: Aseguramos que el contenedor se muestre como flex al cargar la imagen
            document.getElementById("preview-contenedor").style.display = "flex";
        }

        reader.readAsDataURL(input.files[0]);
    } else {
        img.src = "";
        img.style.visibility = "hidden";
        document.getElementById("preview-contenedor").style.display = "none";
    }
}