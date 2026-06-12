const URL_API = "http://127.0.0.1:8000/api";

// LOGIN
const btnLogin = document.getElementById("btn-login");
if (btnLogin) {
    btnLogin.addEventListener("click", async () => {
        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-pass").value.trim();

        if(!email || !password) return alert("Completa todos los campos");

        try {
            const response = await fetch(`${URL_API}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));

                const roleId = Number(data.user.role_id);
                const rutas = { 1: "vistaadmin.html", 2: "vistaoperador.html", 3: "vistacliente.html" };
                window.location.href = rutas[roleId] || "vistacliente.html";
            } else {
                alert("Error: " + (data.message || "Credenciales inválidas"));
            }
        } catch (error) {
            console.error(error);
        }
    });
}

// REGISTRO PÚBLICO (CLIENTES)
const btnRegister = document.getElementById("btn-register");
if(btnRegister) {
    btnRegister.addEventListener("click", async () => {
        const full_name = document.getElementById("reg-name").value.trim();
        const email = document.getElementById("reg-email").value.trim();
        const password = document.getElementById("reg-pass").value.trim();

        if (!full_name || !email || !password) {
            return alert("Por favor, llena todos los campos del formulario mundialista.");
        }

        try {
            const response = await fetch(`${URL_API}/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify({ full_name, email, password, password_confirmation: password })
            });
            
            const data = await response.json();
            
            if(response.ok) {
                alert(data.message || "¡Registro exitoso!");
                window.location.href = "login.html";
            } else {
                alert("Error: " + (data.message || "No se pudo procesar el registro."));
            }
        } catch (e) { 
            console.error("Error de conexión:", e); 
            alert("No se pudo conectar con el servidor de Laravel.");
        }
    });
}