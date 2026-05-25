<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registro de Usuarios</title>
    <script>
        function mostrarMensaje() {
            alert("Registro completado");
            window.location.href = "registro.html";
        }
    </script>
</head>
<body>
<?php
$servername = "localhost";
$username = "root";
$password = "vaflorez1*"; 
$dbname = "vozysena";

// Verificar si se enviaron los datos del formulario
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Obtener los datos del formulario
    $nombre = $_POST["nombre"];
    $correo = $_POST["correo"];
    $contrasena = $_POST["contrasena"];

    // Crear conexión
    $conn = new mysqli($servername, $username, $password, $dbname);

    // Verificar si hay errores en la conexión
    if ($conn->connect_error) {
        die("Error de conexión: " . $conn->connect_error);
    } else {
        echo "Conexión exitosa";
    }
    

    // Preparar la consulta SQL
    $stmt = $conn->prepare("INSERT INTO usuarios (nombre, correo, contrasena) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $nombre, $correo, $contrasena);

    // Ejecutar la consulta y verificar el resultado
    if ($stmt->execute()) {
        echo "<script>mostrarMensaje();</script>";
    } else {
        echo "Error al insertar datos: " . $stmt->error;
    }

    // Cerrar la declaración y la conexión
    $stmt->close();
    $conn->close();
}
?>
</body>
</html>
