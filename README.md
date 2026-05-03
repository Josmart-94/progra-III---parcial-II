# progra-III---parcial-II📱 Aplicación Cliente-Servidor (Spring Boot + React Native)
👤 Autor: Ervin Josue Melgar Martinez

📌 Descripción
Aplicación móvil desarrollada con React Native (Expo) conectada a un backend en Spring Boot mediante una API REST, esta permite realizar operaciones 
sobre una entidad "Tarea".

🧠 Tecnologías utilizadas
Backend
Java 17
Spring Boot
Spring Data JPA
H2 Database
Frontend
React Native
Expo (SDK 54)
Axios
🔧 Funcionalidades la aplicacion nos permitira realizar lo siguiente 
📋 Listar tareas
➕ Crear tareas
❌ Eliminar tareas
🔄 Actualizar tareas (backend)
⚙️ Configuración
Backend
Ir a la carpeta backend:
cd backend
Ejecutar:
mvn spring-boot:run
API disponible en:
http://localhost:8080/api/tareas
📱 Frontend
Ir a la carpeta frontend:
cd frontend
Instalar dependencias:
npm install
Ejecutar:
npx expo start
Cambiar la IP en App.js:
const API = "http://TU_IP:8080/api/tareas";
🔗 Conexión entre frontend y backend

La aplicación móvil se conecta al backend mediante peticiones HTTP utilizando Axios.
El backend expone endpoints REST que devuelven datos en formato JSON.

📎 Repositorio

([Agregar link aquí](https://github.com/Josmart-94/progra-III---parcial-II.git))
