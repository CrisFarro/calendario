const advientoData = [
    { day: 1, content: "Diciembre siempre fue mi mes favorito, pero desde que estás en mi vida, la magia dejó de ser un cuento para convertirse en ti. Empezamos esta cuenta regresiva, aunque mi mejor regalo lo abro cada vez que te miro a los ojos. ❤️" },
    
    { day: 2, content: "Dicen que el tiempo es nuestro recurso más valioso, y por eso quiero gastarlo todo en ti. Si pudiera detener el reloj, lo haría en ese instante exacto en el que sonríes, para quedarme a vivir allí por siempre. ✨" },
    
    { day: 3, content: "No importa cuánto frío traiga la lluvia allá afuera; tu amor es esa fogata constante que abriga mi alma. Eres mi refugio, mi lugar seguro donde el mundo entero deja de doler y todo se vuelve paz." },
    
    { day: 4, content: "He caminado por muchos lugares, pero descubrí que mi destino favorito no está en un mapa. Mi hogar son tus brazos, y la paz absoluta la encuentro al perderme en la profundidad de tu mirada." },
    
    { day: 5, content: "Si el destino existe, le debo la vida por haber entrelazado nuestros caminos. Eres la coincidencia más hermosa de mi historia y la elección que volvería a tomar en cada universo posible." },
    
    { day: 6, content: "El amor verdadero no siempre hace ruido. A veces, es el silencio perfecto de una noche entera durmiendo abrazados, sintiendo tu respiración junto a la mía. (Vale por una noche de series y detener el mundo juntos)." },
    
    { day: 7, content: "Tu risa es mi melodía favorita. Cada vez que te escucho reír, siento que el mundo se detiene y que todo lo malo desaparece. Prometo dedicar mis días a ser el motivo de esa sonrisa que ilumina mi vida." },
    
    { day: 8, content: "Ya no miro al cielo buscando estrellas fugaces para pedir deseos. Todo lo que siempre soñé, todo lo que mi corazón anhelaba, se hizo realidad en el momento en que me tomaste de la mano por primera vez. 🌟" },
    
    { day: 9, content: "Amo la conexión secreta que tenemos. Contigo, los silencios no incomodan, son cálidos; las palabras son caricias al alma, y cada amanecer es una nueva oportunidad para demostrarte que te amo más que ayer." },
    
    { day: 10, content: "¡Feliz aniversario, amor de mi vida! 🥂❤️ Hoy no solo abres una tarjeta, hoy celebramos el milagro de nosotros. Mirar atrás y ver todo lo que hemos construido me llena de orgullo y de lágrimas de felicidad. Eres mi compañera, mi pilar y mi certeza más absoluta. Gracias por elegirme. Te amo hoy, mañana y todas las vidas que nos queden por vivir juntos." },
    
    { day: 11, content: "Si mi vida fuera un libro, tú serías ese capítulo que leo una y otra vez con el corazón acelerado. Eres la poesía más hermosa que el destino escribió para mí, y quiero que seas mi historia interminable. 💖" },
    
    { day: 12, content: "Llegamos a la mitad de este calendario, pero lo nuestro no tiene fechas de caducidad ni finales. Cierra los ojos, amor mío, respira profundo y siente mi abrazo a la distancia, cuidándote y amándote infinitamente. " },
    
    { day: 13, content: "Gracias por sacar a la luz la mejor versión de mí. Tu ternura ilumina mis partes más oscuras, y tu amor me inyecta una fuerza inquebrantable. Siento que puedo conquistar el mundo entero, siempre y cuando sea sosteniendo tu mano." },
    
    { day: 14, content: "No existe un solo amanecer en el que no abra los ojos y dé gracias a la vida por tenerte. Me haces sentir el hombre más afortunado del universo, simplemente por el privilegio de existir en tu mismo tiempo y espacio." },
    
    { day: 15, content: "Mi memoria es un cofre donde guardo cada instante a tu lado como el tesoro más preciado. Cada mirada cómplice, cada beso robado, cada noche conversando... son las joyas que le dan sentido a mi vida. 💎" },
    
    { day: 16, content: "Sé cuánto te esfuerzas cada día y lo cansada que a veces terminas. Este mensaje vale por un masaje infinito, mis caricias más suaves y la promesa inquebrantable de ser tu descanso cuando el mundo te pese demasiado. ✨" },
    
    { day: 17, content: "Tienes el superpoder mágico de curar mis días grises. Basta un mensaje tuyo, una nota de voz o imaginar tu sonrisa para que la tormenta pase. Eres el faro que siempre me guía de vuelta a la calma." },
    
    { day: 18, content: "Si mi corazón tuviera voz, no usaría palabras. Solo latiría con una fuerza desbordante cada vez que te acercas, gritando en su propio idioma que te pertenece por completo y para siempre." },
    
    { day: 19, content: "He visto cielos estrellados y atardeceres que quitan el aliento, pero te juro que ninguna maravilla de la naturaleza se compara con la belleza deslumbrante de tu alma y la nobleza infinita de tu corazón. " },
    
    { day: 20, content: "Me enamoré de tus virtudes, pero me quedé por tus miedos y tus manías. Amo cada pequeña grieta y cada detalle que te hace ser tú. Para mis ojos, eres la definición exacta de la perfección." },
    
    { day: 21, content: "Las calles se llenan de luces y todos corren buscando el regalo perfecto. Yo solo sonrío en silencio, sabiendo que el universo ya me entregó el tesoro más grande de todos cuando cruzó tu mirada con la mía. 🎁" },
    
    { day: 22, content: "Eres la calma que aplaca mis tormentas, mi confidente más leal, mi cómplice de aventuras y la locura más hermosa que me ha pasado. No eres solo mi novia, eres mi hogar y mi todo. 💫" },
    
    { day: 23, content: "A solo unas horas de Navidad, quiero que sepas que mi mayor deseo no se envuelve con papel ni se deja bajo el árbol. Mi deseo lo estás leyendo ahora mismo. Eres la estrella que ilumina mi vida entera. 🌠" },
    
    { day: 24, content: `
        ¡Feliz Navidad, amor de mi vida! 🎄❤️<br><br>
        Gracias por pintar este fin de año con los colores más hermosos y por enseñarme lo que significa amar de verdad. Mi único deseo para esta Nochebuena, y para el resto de mis días, es seguir creando recuerdos de tu mano. Te amo. ❤️<br><br>
        <img src="img/nuestra-foto.jpg" alt="Nosotros" class="w-full h-auto rounded-2xl shadow-md border-4 border-white mt-4 object-cover transform hover:scale-105 transition-transform duration-300">
    ` }
];