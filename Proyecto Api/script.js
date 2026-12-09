
/* ==========================================
   NASA IMAGE AND VIDEO LIBRARY API
========================================== */

const API_URL =
    "https://images-api.nasa.gov/search?q=nebula&media_type=image&page_size=9";

const galeria = document.getElementById("galeria");
const mensaje = document.getElementById("mensaje-resultados");


/* ==========================================
   CONSULTAR LA API
========================================== */

async function obtenerImagenes() {

    try {

        mensaje.textContent = "Consultando imágenes de NASA...";

        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const resultado = await respuesta.json();

        const elementos = resultado.collection.items || [];

        galeria.innerHTML = "";

        elementos.forEach(elemento => {

            const datos = elemento.data?.[0];

            if (!datos || datos.media_type !== "image") {
                return;
            }

            const imagenNASA = elemento.links?.find(
                enlace => enlace.render === "image"
            );

            if (!imagenNASA) {
                return;
            }

            crearTarjeta(datos, imagenNASA.href);

        });

        mensaje.textContent =
            `Mostrando ${galeria.children.length} imágenes del archivo de NASA.`;

        if (galeria.children.length === 0) {
            mensaje.textContent =
                "No se encontraron imágenes disponibles.";
        }

    } catch (error) {

        console.error("Error en la API:", error);

        mensaje.textContent =
            "No fue posible obtener las imágenes de NASA.";

    }
}


/* ==========================================
   CREAR TARJETAS
========================================== */

function crearTarjeta(datos, urlImagen) {

    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-imagen";

    const imagen = document.createElement("img");

    imagen.src = urlImagen;
    imagen.alt = datos.title || "Imagen del universo";
    imagen.loading = "lazy";

    const informacion = document.createElement("div");
    informacion.className = "informacion-imagen";

    const fecha = document.createElement("p");
    fecha.className = "fecha-imagen";

    fecha.textContent = datos.date_created
        ? new Date(datos.date_created).toLocaleDateString("es-MX")
        : "Fecha no disponible";

    const titulo = document.createElement("h3");
    titulo.textContent = datos.title || "Imagen sin título";

    const descripcion = document.createElement("p");
    descripcion.className = "descripcion-imagen";

    descripcion.textContent =
        datos.description || "Descripción no disponible.";

    const credito = document.createElement("p");
    credito.className = "credito-imagen";

    credito.textContent =
        `Fuente: NASA${datos.center ? " · " + datos.center : ""}`;

    imagen.onerror = () => {
        tarjeta.remove();

        mensaje.textContent =
            `Mostrando ${galeria.children.length} imágenes del archivo de NASA.`;
    };

    informacion.append(
        fecha,
        titulo,
        descripcion,
        credito
    );

    tarjeta.append(
        imagen,
        informacion
    );

    galeria.appendChild(tarjeta);
}


/* ==========================================
   INICIAR
========================================== */

obtenerImagenes();
