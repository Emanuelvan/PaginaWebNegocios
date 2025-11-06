 const productos = [
            {
                id: 1,
                nombre: "Elden Ring: Shadow of the Erdtree",
                precio: 59.99,
                imagen: "https://upload.wikimedia.org/wikipedia/en/b/b9/Elden_Ring_Box_art.jpg"
            },
            {
                id: 2,
                nombre: "Cyberpunk 2077: Ultimate Edition",
                precio: 45.00,
                imagen: "https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg"
            },
            {
                id: 3,
                nombre: "Stardew Valley",
                precio: 14.99,
                imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/capsule_616x353.jpg?t=1754692865"
            },
            {
                id: 4,
                nombre: "Helldivers 2",
                precio: 39.99,
                imagen: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/0923772f6455817a49de28df78c046af3d115a25/header_spanish.jpg?t=1757033568"
            },
            {
                id: 5,
                nombre: "Baldur's Gate 3",
                precio: 59.99,
                imagen: "https://images.gog-statics.com/0a805be8cf3d0848483595fb492b2f99d6def432e2fb9ed42c029cb38f9ccfdd.jpg"
            },
            {
                id: 6,
                nombre: "Hollow Knight",
                precio: 19.99,
                imagen: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/367520/header.jpg?t=1695270428"
            },
            {
                id: 7,
                nombre: "Zelda: Tears of the Kingdom",
                precio: 69.99,
                imagen: "https://www.qualbert.com/wp-content/uploads/2023/06/Tears-of-the-Kingdom-wallpaper.jpg"
            }
        ];
        const carrito = [];
        const contenedorProductos = document.getElementById("productos");
        const listaCarrito = document.getElementById("lista-carrito");
        const totalCarrito = document.getElementById("total");
        const modal = document.getElementById('custom-modal');
        const modalMessage = document.getElementById('modal-message');
        const modalConfirm = document.getElementById('modal-confirm');
        const modalCancel = document.getElementById('modal-cancel');
        function showModal(message, type = 'alert') {
            return new Promise((resolve) => {
                modalMessage.textContent = message;
                
                if (type === 'confirm') {
                    modalConfirm.style.display = 'inline-block';
                    modalCancel.style.display = 'inline-block';
                } else { // 'alert'
                    modalConfirm.style.display = 'inline-block';
                    modalCancel.style.display = 'none';
                }

                modal.style.display = 'flex';
                modalConfirm.onclick = () => {
                    modal.style.display = 'none';
                    resolve(true); // Resuelve como "confirmado"
                };
                
                modalCancel.onclick = () => {
                    modal.style.display = 'none';
                    resolve(false); // Resuelve como "cancelado"
                };
            });
        }
        function mostrarProductos() {
            productos.forEach(prod => {
                const div = document.createElement("div");
                div.className = "producto";
                div.innerHTML = `
                    <img src="${prod.imagen}" alt="${prod.nombre}" onerror="this.src='https://placehold.co/400x300/1e1e1e/FFF?text=Error+Imagen'">
                    <h3>${prod.nombre}</h3>
                    <p>Precio: $${prod.precio.toFixed(2)}</p>
                    <button onclick="agregarAlCarrito(${prod.id})">Agregar al carrito</button>
                `;
                contenedorProductos.appendChild(div);
            });
        }
        function agregarAlCarrito(id) {
            const productoExistente = carrito.find(p => p.id === id);
            
            if (productoExistente) {
                productoExistente.cantidad++;
            } else {
                const producto = productos.find(p => p.id === id);
                carrito.push({ ...producto, cantidad: 1 });
            }
            actualizarCarrito();
        }
        function actualizarCarrito() {
            listaCarrito.innerHTML = ""; // Limpia la lista
            let total = 0;
            let totalItems = 0;

            if (carrito.length === 0) {
                listaCarrito.innerHTML = "<li>Tu carrito está vacío</li>";
            } else {
                carrito.forEach(item => {
                    const li = document.createElement("li");
                    li.textContent = `${item.nombre} x${item.cantidad} - $${(item.precio * item.cantidad).toFixed(2)}`;
                    listaCarrito.appendChild(li);
                    
                    total += item.precio * item.cantidad;
                    totalItems += item.cantidad;
                });
            }

            totalCarrito.textContent = total.toFixed(2);
            actualizarTituloCarrito(totalItems);
        }

        function actualizarTituloCarrito(cantidad) {
            const titulo = document.querySelector(".carrito h2");
            titulo.textContent = `Carrito de Compras (${cantidad})`;
        }

        async function vaciarCarrito() {
            if (carrito.length === 0) {
                showModal("El carrito ya está vacío.", "alert");
                return;
            }

            // MEJORA: Mostrar un mensaje (modal) al hacer clic.
            const confirmado = await showModal("¿Estás seguro de que quieres vaciar el carrito?", "confirm");
            
            if (confirmado) {
                carrito.length = 0; // Limpia el array
                actualizarCarrito();
                showModal("Carrito vaciado correctamente.", "alert");
            }
        }
        async function finalizarCompra() {
            if (carrito.length === 0) {
                showModal("El carrito está vacío. Agrega productos antes de finalizar la compra.", "alert");
                return;
            }
            await showModal("🎉 ¡Gracias por tu compra! En breve recibirás un correo de confirmación.", "alert");
            
            carrito.length = 0;
            actualizarCarrito();
        }

        function agregarBotonFinalizar() {
            const botonFinalizar = document.createElement("button");
            botonFinalizar.textContent = "Finalizar Compra";
            botonFinalizar.className = "finalizar"; // Clase CSS para el botón
            botonFinalizar.onclick = finalizarCompra;

            document.querySelector(".carrito").appendChild(botonFinalizar);
        }
        document.addEventListener("DOMContentLoaded", () => {
            mostrarProductos();
            actualizarCarrito(); 
            agregarBotonFinalizar();
        });