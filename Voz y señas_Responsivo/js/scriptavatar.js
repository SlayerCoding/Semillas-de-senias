var scene = new THREE.Scene();
scene.background = new THREE.Color(0xffffff);

// Obtener el contenedor
var container = document.getElementById('canvas-container');
var width = container.clientWidth;
var height = container.clientHeight;

// Cámara responsive
var camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
var renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(width, height);

container.appendChild(renderer.domElement);

var ambientLight = new THREE.AmbientLight(0xffffff, 0.99);
scene.add(ambientLight);

var directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(1, 15, 5);
scene.add(directionalLight);

var pointLight = new THREE.PointLight(0xffffff, 0.8);
pointLight.position.set(2, 2, 2);
scene.add(pointLight);

var loader = new THREE.GLTFLoader();
var avatar, mixer;

loader.load('./source/saeedd.glb', function (gltf) {
    avatar = gltf.scene;
    avatar.scale.set(3.5, 3, 3);
    avatar.position.set(0, -3, 0); // Centrado en X, ajustado en Y
    scene.add(avatar);

    mixer = new THREE.AnimationMixer(avatar);
}, undefined, function (error) {
    console.error('Error al cargar el modelo:', error);
});

// Posición de cámara para centrar el avatar
camera.position.z = 3;
camera.position.y = 1;
camera.position.x = 0; // Centrado en X

function animate() {
    requestAnimationFrame(animate);
    if (mixer) mixer.update(0.01);
    renderer.render(scene, camera);
}
animate();

// Función para redimensionar el canvas de forma responsive
function onWindowResize() {
    var container = document.getElementById('canvas-container');
    var width = container.clientWidth;
    var height = container.clientHeight;
    
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
}

window.addEventListener('resize', onWindowResize);

// Solicitar permisos al cargar (solo Cordova)
document.addEventListener('deviceready', function() {
    if (window.plugins && window.plugins.speechRecognition) {
        window.plugins.speechRecognition.hasPermission(
            function(hasPermission) {
                if (!hasPermission) {
                    window.plugins.speechRecognition.requestPermission(
                        function() {
                            console.log("Permiso de micrófono concedido");
                        },
                        function() {
                            console.log("Permiso de micrófono denegado");
                        }
                    );
                }
            }
        );
    }
}, false);

function palabra() {
    var palabras = document.getElementById("inputText").value.toLowerCase();

    if (palabras === "hola") {
        cargarYReproducirAnimacion('./source/Hola.glb');
    } else if (palabras === "como estas") {
        cargarYReproducirAnimacion('./source/como_estasglb.glb');
    } else if (palabras === "adios") {
        cargarYReproducirAnimacion('./source/adios.glb');
    } else {
        console.log("Palabra no reconocida");
    }
}

function cargarYReproducirAnimacion(rutaAnimacion) {
    if (mixer) mixer.stopAllAction();
    loader.load(rutaAnimacion, function (gltf) {
        var nuevaAnimacion = gltf.animations[0];
        if (nuevaAnimacion) {
            var action = mixer.clipAction(nuevaAnimacion);
            action.reset().play();
            action.clampWhenFinished = true;
            action.loop = THREE.LoopOnce;
        }
    }, undefined, function (error) {
        console.error('Error al cargar la animación:', error);
    });
}

// Reconocimiento de voz compatible con Cordova
function VozATexto() {
    // Verificar si estamos en Cordova (dispositivo móvil)
    if (window.plugins && window.plugins.speechRecognition) {
        // Usar plugin de Cordova
        var options = {
            language: "es-MX",
            matches: 1,
            prompt: "Habla ahora...",
            showPopup: true
        };

        window.plugins.speechRecognition.startListening(
            function(result) {
                // Éxito: procesar el texto reconocido
                var textoTranscrito = result[0].toLowerCase();
                textoTranscrito = textoTranscrito.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
                
                document.getElementById("inputText").value = textoTranscrito;
                palabra();
            },
            function(error) {
                // Error
                console.error("Error en reconocimiento de voz:", error);
                
                if (error && error.toString().includes("permission")) {
                    alert("⚠️ Necesitas dar permiso de micrófono.\n\nVe a: Configuración > Aplicaciones > Tu App > Permisos > Micrófono");
                } else {
                    alert("Error al reconocer voz: " + error);
                }
            },
            options
        );
    } 
    // Fallback para navegadores web (escritorio)
    else if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = "es-MX";

        recognition.onresult = (event) => {
            let textoTranscrito = event.results[0][0].transcript.toLowerCase();
            textoTranscrito = textoTranscrito.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

            document.getElementById("inputText").value = textoTranscrito;
            palabra();
        };

        recognition.onerror = (event) => {
            console.error("Error en reconocimiento de voz:", event.error);
        };

        recognition.start();
    } 
    else {
        alert("Reconocimiento de voz no disponible en este dispositivo");
    }
}

function crearNubes() {
    const background = document.getElementById('background');
    if (!background) return;
    
    for (let i = 0; i < 5; i++) {
        const cloud = document.createElement('div');
        cloud.className = 'cloud';
        cloud.style.top = `${Math.random() * 70 + 10}%`;
        cloud.style.left = `${Math.random() * 100}%`;
        cloud.style.animationDuration = `${Math.random() * 20 + 20}s`;
        background.appendChild(cloud);
    }
}

crearNubes();