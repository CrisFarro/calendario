document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("calendar-grid");
    const modal = document.getElementById("modal");
    const modalTitle = document.getElementById("modal-title");
    const modalMessage = document.getElementById("modal-message");
    const closeModal = document.getElementById("close-modal");
    const modalContent = document.getElementById("modal-content");
    const nieveContainer = document.getElementById("nieve-container");
    const lucesContainer = document.getElementById("luces-container");

    const today = new Date();
    const currentDay = today.getDate();
    const currentMonth = today.getMonth(); // 11 = Diciembre

    // Generar Luces Superiores Dinámicamente (30 focos)
    for(let i = 0; i < 30; i++) {
        let luz = document.createElement("div");
        luz.className = "luz";
        lucesContainer.appendChild(luz);
    }

    const coloresFestivos = ['bg-pink-300', 'bg-emerald-300', 'bg-blue-300', 'bg-amber-300', 'bg-rose-400', 'bg-purple-300'];
    const emojis = ['🎁', '❄️', '🦌', '🎄', '🧸', '🔔', '🍪', '🧦'];

    // 1. Generar Calendario
    for (let i = 1; i <= 24; i++) {
        const dayData = advientoData.find(d => d.day === i) || { content: "¡Sorpresa pronto!" };
        const card = document.createElement("div");
        
        const color = coloresFestivos[i % coloresFestivos.length];
        const emoji = emojis[i % emojis.length];
        
        card.className = `${color} tarjeta-regalo h-32 md:h-40 w-full cursor-pointer rounded-[1.5rem] border-4 border-white/80 flex flex-col items-center justify-center text-white transition-all duration-300 transform hover:scale-110 hover:-translate-y-3 hover:shadow-[0_15px_30px_rgba(0,0,0,0.2)] relative overflow-hidden backdrop-blur-sm`;
        
        card.innerHTML = `
            <span class="text-4xl md:text-5xl mb-2 drop-shadow-md filter group-hover:brightness-110">${emoji}</span>
            <span class="text-3xl md:text-4xl font-navidad drop-shadow-lg font-black tracking-widest">${i}</span>
            <div class="absolute inset-0 bg-white/20 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        `;

        card.addEventListener("click", () => {
            if (currentMonth !== 11) {
                mostrarModal("¡Falta un poquito! 🙈", "Este calendario mágico solo funciona en diciembre, amor.");
                return;
            }
            if (currentDay < i) {
                mostrarModal("Chismosa! :v", `Aún no es día ${i}. Tendrás que esperar un poquito más para esta sorpresa.`);
                return;
            }

            mostrarModal(`Día ${i} 💌`, dayData.content);
            card.classList.add("opacity-60", "saturate-50");
            card.innerHTML = `<span class="text-6xl drop-shadow-md animate-pulse">❤️</span>`;
        });

        grid.appendChild(card);
    }

    // 2. Nieve 3D Dinámica
    function crearNieve() {
        for (let i = 0; i < 60; i++) {
            let copo = document.createElement("div");
            copo.className = "copo";
            copo.innerHTML = "❄";
            
            let tamano = Math.random() * 1.5 + 0.5; // Entre 0.5rem y 2rem
            copo.style.left = Math.random() * 100 + "vw";
            copo.style.fontSize = tamano + "rem";
            
            // Efecto de profundidad: los copos grandes caen más rápido y los pequeños son borrosos
            if(tamano < 1) {
                copo.style.filter = "blur(2px)";
                copo.style.animationDuration = (Math.random() * 5 + 10) + "s"; // 10s - 15s
            } else {
                copo.style.filter = "blur(0px)";
                copo.style.animationDuration = (Math.random() * 3 + 5) + "s"; // 5s - 8s
            }
            
            copo.style.animationDelay = (Math.random() * 5) + "s";
            nieveContainer.appendChild(copo);
        }
    }
    crearNieve();

// 3. Funciones del Modal (Animación Suave)
    function mostrarModal(titulo, mensaje) {
        modalTitle.textContent = titulo;
        // ¡CAMBIO AQUÍ! Usamos innerHTML para que lea etiquetas como <img> o <br>
        modalMessage.innerHTML = mensaje; 
        
        modal.classList.remove("hidden");
        setTimeout(() => {
            modal.classList.remove("opacity-0");
            modalContent.classList.remove("scale-95");
            modalContent.classList.add("scale-100");
        }, 20);
    }

    closeModal.addEventListener("click", () => {
        modal.classList.add("opacity-0");
        modalContent.classList.remove("scale-100");
        modalContent.classList.add("scale-95");
        
        setTimeout(() => {
            modal.classList.add("hidden");
        }, 300);
    });
});