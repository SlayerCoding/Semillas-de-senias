// Diccionario de imágenes
const imagenesPaths = {
    "hola": "img/holaa.png",
    "gracias": "img/gracias.png",
    "lo siento": "img/sorry.png",
    "adios": "img/adios.png",
    "ecsl": "img/nom.png",
    "lunes": "img/lunes.png",
    "martes": "img/martes.png",
    "numeros": "img/numeros.png",
    "uno": "img/uno.png",
    "1": "img/uno.png",
    "dos": "img/dos.png",
    "2": "img/dos.png",
    "letra a": "img/a.png",
    "letra b": "img/b.png",
    "letra c": "img/c.png",
    "letra d": "img/d.png",
    "letra e": "img/e.png",
    "letra f": "img/f.png",
    "letra g": "img/g.png",
    "letra h": "img/h.png",
    "letra i": "img/i.png",
    "letra j": "img/j.png",
    "letra k": "img/k.png",
    "letra l": "img/l.png",
    "letra m": "img/m.png",
    "letra n": "img/n.png",
    "letra ñ": "img/ñ.png",
    "letra o": "img/o.png",
    "letra p": "img/p.png",
    "letra q": "img/q.png",
    "letra r": "img/r.png",
    "letra s": "img/s.png",
    "letra t": "img/t.png",
    "letra u": "img/u.png",
    "letra v": "img/v.png",
    "letra w": "img/w.png",
    "letra x": "img/x.png",
    "letra y": "img/y.png",
    "letra z": "img/z.png",
    "letra á": "img/a.png",
    "letra é": "img/e.png",
    "letra í": "img/i.png",
    "letra ó": "img/o.png",
    "letra ú": "img/u.png"
};

let primeraVez = true;

// Función para cargar imagen con manejo de errores
function cargarImagen(ruta) {
    const imgElement = document.getElementById("imagen");
    if (!imgElement) {
        console.error("Elemento 'imagen' no encontrado");
        return;
    }

    // Limpiar eventos anteriores
    imgElement.onerror = null;
    imgElement.onload = null;

    // Intentar cargar la imagen
    imgElement.src = ruta;
    
    imgElement.onerror = function() {
        if (primeraVez) {
            primeraVez = false;
            const letra = ruta.split('/').pop().replace('.png', '');
            alert("❌ Error cargando imagen: " + ruta + "\n\n" +
                  "La imagen existe en tu carpeta pero no se puede cargar.\n\n" +
                  "Posibles soluciones:\n" +
                  "1. Reconstruye la app: cordova build android\n" +
                  "2. Verifica config.xml\n" +
                  "3. Limpia el proyecto: cordova clean");
        }
        console.error("Error cargando:", ruta);
    };

    imgElement.onload = function() {
        console.log("✓ Imagen cargada:", ruta);
    };
}

// Función que muestra las letras con imágenes
function mostrarLetrasConImagenes(palabra) {
    let index = 0;
    
    function mostrarLetra() {
        if (index < palabra.length) {
            let letra = palabra[index].toLowerCase();
            letra = letra.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

            const claveImagen = `letra ${letra}`;
            
            if (imagenesPaths[claveImagen]) {
                const rutaCompleta = imagenesPaths[claveImagen];
                cargarImagen(rutaCompleta);
            } else {
                console.log("No hay imagen para:", letra);
            }
            
            index++;
            setTimeout(mostrarLetra, 2000);
        }
    }
    
    mostrarLetra();
}

// Función para procesar el texto completo
function procesarTexto(texto) {
    const palabras = texto.split(" ");
    let tiempoTotal = 0;

    palabras.forEach((palabra) => {
        palabra = palabra.trim();
        
        if (palabra.length === 0) return;
        
        if (palabra in imagenesPaths) {
            setTimeout(() => {
                cargarImagen(imagenesPaths[palabra]);
            }, tiempoTotal);
            tiempoTotal += 3000;
        } else {
            setTimeout(() => {
                mostrarLetrasConImagenes(palabra);
            }, tiempoTotal);
            tiempoTotal += palabra.length * 2000;
        }
    });
}

// Variable para controlar el reconocimiento
let reconocimientoActivo = false;

// Función principal simplificada
function VozATexto() {
    // Evitar múltiples llamadas simultáneas
    if (reconocimientoActivo) {
        return;
    }
    
    const esCordova = typeof window.cordova !== 'undefined' && 
                      window.plugins && 
                      window.plugins.speechRecognition;
    
    if (esCordova) {
        VozATextoCordova();
    } else if (window.webkitSpeechRecognition) {
        VozATextoWeb();
    } else {
        alert("El reconocimiento de voz no está disponible");
    }
}

// Implementación para navegadores web
function VozATextoWeb() {
    const recognition = new webkitSpeechRecognition();
    recognition.lang = "es-mx";
    reconocimientoActivo = true;

    recognition.onresult = (event) => {
        reconocimientoActivo = false;
        let textoOriginal = event.results[0][0].transcript;
        
        const vozElement = document.getElementById("VozATexto");
        if (vozElement) {
            vozElement.innerText = textoOriginal;
        }
        
        let textoNormalizado = textoOriginal.toLowerCase();
        textoNormalizado = textoNormalizado.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        
        procesarTexto(textoNormalizado);
    };

    recognition.onerror = (event) => {
        reconocimientoActivo = false;
        console.error("Error de reconocimiento de voz:", event.error);
    };

    recognition.onend = () => {
        reconocimientoActivo = false;
    };

    recognition.start();
}

// Implementación para Cordova - MUY SIMPLIFICADA
function VozATextoCordova() {
    const recognition = window.plugins.speechRecognition;
    
    // Configuración mínima sin popup de Google
    const options = {
        language: "es-MX",
        matches: 1,
        showPopup: false,  // IMPORTANTE: desactivar el popup de Google
        prompt: ""         // Sin prompt
    };

    reconocimientoActivo = true;

    // Verificar permiso primero
    recognition.hasPermission(
        function(hasPermission) {
            if (hasPermission) {
                iniciarReconocimiento();
            } else {
                // Solicitar permiso de forma silenciosa
                recognition.requestPermission(
                    function() {
                        iniciarReconocimiento();
                    },
                    function() {
                        reconocimientoActivo = false;
                        alert("Se necesita permiso de micrófono para usar esta función");
                    }
                );
            }
        },
        function(error) {
            reconocimientoActivo = false;
            console.error("Error verificando permiso:", error);
        }
    );

    function iniciarReconocimiento() {
        recognition.startListening(
            function(results) {
                reconocimientoActivo = false;
                let textoOriginal = results[0];
                
                const vozElement = document.getElementById("VozATexto");
                if (vozElement) {
                    vozElement.innerText = textoOriginal;
                }
                
                let textoNormalizado = textoOriginal.toLowerCase();
                textoNormalizado = textoNormalizado.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                
                procesarTexto(textoNormalizado);
            },
            function(error) {
                reconocimientoActivo = false;
                console.error("Error de reconocimiento:", error);
                
                // Solo mostrar alerta si no es un error de cancelación
                if (error !== "No match" && error !== "Not allowed") {
                    alert("Error: " + error);
                }
            },
            options
        );
    }
}

// Función para detener el reconocimiento si es necesario
function detenerReconocimiento() {
    if (reconocimientoActivo && window.plugins && window.plugins.speechRecognition) {
        window.plugins.speechRecognition.stopListening(
            function() {
                reconocimientoActivo = false;
                console.log("Reconocimiento detenido");
            },
            function(error) {
                console.error("Error deteniendo reconocimiento:", error);
            }
        );
    }
    reconocimientoActivo = false;
}