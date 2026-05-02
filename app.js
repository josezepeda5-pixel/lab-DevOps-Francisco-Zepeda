const express = require('express');
const app = express();
const os = require('os');
const port = process.env.PORT || 3000;



const toMB = (bytes) => (bytes / 1024 / 1024).toFixed(2);

app.get('/', (req, res) => {
    res.json({
        proyecto: "Laboratorio DevOps - Sesión 1",
        estudiante_rol: "Software Engineer",
        entorno_info: {
            sistema_operativo: os.type(),
            plataforma: os.platform(),
            arquitectura: os.arch(),
            host_name: os.hostname(),
            uptime_segundos: os.uptime()
        },
        recursos_contenedor: {
            memoria_total_mb: toMB(os.totalmem()),
            memoria_libre_mb: toMB(os.freemem()),
            cpus: os.cpus().length
        },
        status: "Online",
        mensaje: "¡Contenedor Docker ejecutándose con éxito! 🚀"
    });
});

app.listen(port, '0.0.0.0', () => {
    console.log(`\n🚀 Servidor Profesional DevOps corriendo`);
    console.log(`📍 URL: http://localhost:${port}`);
    console.log(`🐳 Host: ${os.hostname()}\n`);
});