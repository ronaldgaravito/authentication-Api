#  Authentication API

Una API de autenticación segura y profesional construida con **Node.js**, **Express** y **PostgreSQL**. Implementa buenas prácticas de seguridad como encriptación de contraseñas con Bcrypt y tokens JWT para sesiones.

---

##  Tabla de Contenidos
- [Características](#características)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Endpoints](#endpoints)
- [Ejemplos de Uso](#ejemplos-de-uso)
- [Seguridad](#seguridad)
- [Solución de Problemas](#solución-de-problemas)
- [Próximas Mejoras](#próximas-mejoras)
- [Licencia](#licencia)

---

##  Características

✅ **Registro de Usuarios**: Crea nuevas cuentas con encriptación de contraseña  
✅ **Login Seguro**: Genera tokens JWT para autenticación  
✅ **Middleware de Protección**: Rutas privadas que requieren token válido  
✅ **Base de Datos Relacional**: PostgreSQL con ORM Sequelize  
✅ **Encriptación**: Bcrypt para hashear contraseñas (nunca se guardan en texto plano)  
✅ **Variables de Entorno**: Protege tus credenciales con `.env`  
✅ **CORS Habilitado**: Permite solicitudes desde otros dominios  
✅ **Logging**: Morgan registra todas las peticiones HTTP  

---

##  Requisitos Previos

Antes de empezar, necesitas tener instalado:

- **Node.js** (v14 o superior) - [Descargar](https://nodejs.org/)
- **PostgreSQL** (v12 o superior) - [Descargar](https://www.postgresql.org/)
- **Git** - [Descargar](https://git-scm.com/)
- **NPM** (viene con Node.js)

Para verificar que está todo instalado:
```bash
node --version
npm --version
psql --version
```

---

##  Instalación

### Paso 1: Clonar el Repositorio
```bash
git clone https://github.com/ronaldgaravito/authentication-Api.git
cd authentication-Api
```

### Paso 2: Instalar Dependencias
```bash
npm install
```

### Paso 3: Crear la Base de Datos en PostgreSQL
Abre una terminal y ejecuta estos comandos (reemplaza `tu_password` con una contraseña segura):

```bash
# Conectarse a PostgreSQL como superusuario
sudo -u postgres psql

# Dentro de psql, ejecutar estos comandos:
CREATE DATABASE auth_db;
CREATE USER ronald WITH PASSWORD 'tu_password';
ALTER DATABASE auth_db OWNER TO ronald;
\q
```

### Paso 4: Configurar Variables de Entorno
Crea un archivo `.env` en la raíz del proyecto:
```env
PORT=3000
DB_NAME=auth_db
DB_USER=ronald
DB_PASSWORD=tu_password
DB_HOST=localhost
JWT_SECRET=tu_secreto_muy_seguro_y_largo_123456789
```

 

### Paso 5: Iniciar el Servidor
```bash
npm run dev
```

Si todo funcionó, verás en la terminal:
```
◇ injected env (6) from .env
Base de datos sincronizada
Servidor corriendo en puerto 3000
```

---

## 📁 Estructura del Proyecto

```
authentication-Api/
│
├── config/
│   └── db.js                 # Configuración de conexión a PostgreSQL
│
├── controllers/
│   └── authController.js     # Lógica de registro y login
│
├── middleware/
│   └── auth.js              # Verificación de tokens JWT
│
├── models/
│   └── User.js              # Modelo de usuario con encriptación
│
├── routes/
│   └── authRoutes.js        # Definición de endpoints
│
├── .env                      # Variables de entorno (NO SE SUBE A GIT)
├── .gitignore               # Archivos que no se suben a GitHub
├── index.js                 # Servidor principal
├── package.json             # Dependencias del proyecto
└── README.md               # Este archivo
```

### Explicación de cada carpeta:

**`config/`**: Almacena la configuración de la aplicación (conexión a BD)  
**`controllers/`**: Contiene la lógica de negocio (qué hace cada endpoint)  
**`middleware/`**: Funciones intermedias que protegen rutas (como guardias)  
**`models/`**: Estructura de datos (qué campos tiene un usuario)  
**`routes/`**: Define los endpoints disponibles de la API  

---

##  Endpoints

### 1. Registro de Usuario
**POST** `/api/auth/register`

**Descripción**: Crea un nuevo usuario en la base de datos.

**Body (JSON):**
```json
{
  "username": "ronald",
  "email": "ronald@correo.com",
  "password": "clave_segura_123"
}
```

**Respuesta Exitosa (201):**
```json
{
  "message": "Usuario creado",
  "userId": 1
}
```

**Respuesta Error (400):**
```json
{
  "error": "El email ya está registrado"
}
```

---

### 2. Inicio de Sesión
**POST** `/api/auth/login`

**Descripción**: Valida las credenciales y devuelve un token JWT válido por 1 hora.

**Body (JSON):**
```json
{
  "email": "ronald@correo.com",
  "password": "clave_segura_123"
}
```

**Respuesta Exitosa (200):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiaWF0IjoxNzc5MDc3MzIyLCJleHAiOjE3NzkwODA5MjJ9.9ZPn-v6xFIygDcASYkemjf0e3kbxmojTO15Bj7V4Ujw"
}
```

**Respuesta Error (401):**
```json
{
  "error": "Credenciales inválidas"
}
```

---

### 3. Ver Perfil (Ruta Protegida)
**GET** `/api/auth/perfil`

**Descripción**: Muestra información privada del usuario logueado. **REQUIERE TOKEN**.

**Headers Requeridos:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Respuesta Exitosa (200):**
```json
{
  "message": "Bienvenido a tu perfil privado",
  "userId": 1
}
```

**Respuesta Error (401):**
```json
{
  "error": "Acceso denegado. No se proporcionó un token."
}
```

---

##  Ejemplos de Uso

### Usar con cURL (Terminal)

#### 1. Registrar un nuevo usuario
```bash
curl -X POST http://localhost:3000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{
       "username": "ronald",
       "email": "ronald@test.com",
       "password": "clave123"
     }'
```

#### 2. Iniciar sesión
```bash
curl -X POST http://localhost:3000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{
       "email": "ronald@test.com",
       "password": "clave123"
     }'
```

*(La respuesta incluirá un token largo. Cópialo.)*

#### 3. Acceder a ruta protegida con el token
```bash
curl -X GET http://localhost:3000/api/auth/perfil \
     -H "Authorization: Bearer TU_TOKEN_AQUI"
```

---

### Usar con Herramientas Visuales

Si prefieres una interfaz gráfica en lugar de comandos en terminal, usa:

- **Thunder Client** (Extensión de VS Code - Recomendada)
- **Postman** (Aplicación dedicada)
- **Insomnia** (Alternativa a Postman)

---

##  Seguridad

### ¿Cómo protegemos tu aplicación?

1. **Encriptación de Contraseñas (Bcrypt)**
   - Las contraseñas se hashean antes de guardarse en la BD
   - Imposible recuperar la contraseña original
   - Cada contraseña tiene un "salt" único

2. **JSON Web Tokens (JWT)**
   - El token expira después de 1 hora (por seguridad)
   - Solo el servidor puede crear tokens válidos (con `JWT_SECRET`)
   - Si alguien intenta falsificar un token, será rechazado

3. **Variables de Entorno**
   - Las credenciales de la BD no están en el código
   - El archivo `.env` está en `.gitignore` (no se sube a GitHub)

4. **CORS**
   - Limita qué sitios web pueden usar tu API
   - Previene ataques de origen cruzado

### Cómo mantenerlo seguro:

✅ Cambia el `JWT_SECRET` a algo largo y aleatorio  
✅ Nunca compartas tu `.env` o `.gitignore`  
✅ Usa contraseñas fuertes en PostgreSQL  
✅ Actualiza regularmente las dependencias (`npm update`)  

---

##  Solución de Problemas

### Error: "Base de datos no se conecta"
**Solución:**
1. Verifica que PostgreSQL esté funcionando:
   ```bash
   sudo systemctl status postgresql
   ```
2. Si no está corriendo, inicia el servicio:
   ```bash
   sudo systemctl start postgresql
   ```

### Error: "Credenciales inválidas" en login
**Soluciones:**
- Revisa que el email y contraseña sean exactos
- Asegúrate de que el usuario existe (intenta registrarte primero)

### Error: "Token no válido"
**Soluciones:**
- El token puede haber expirado (válido solo 1 hora)
- Intenta hacer login nuevamente para obtener un token nuevo
- Verifica que estés usando la palabra clave `Bearer` en el header

### Error: "non-fast-forward" al hacer `git push`
**Solución:**
```bash
git push origin main --force
```

---

##  Próximas Mejoras

Funcionalidades que podrías agregar:

- [ ] Endpoint para cambiar contraseña
- [ ] Recuperación de contraseña por email
- [ ] Sistema de roles (admin, user, moderador)
- [ ] Refresh tokens (para mantener sesión más tiempo)
- [ ] Endpoint para borrar cuenta
- [ ] Two-Factor Authentication (2FA)
- [ ] Rate limiting (limitar intentos de login fallidos)
- [ ] Tests unitarios con Jest

---

##  Licencia

Este proyecto está bajo la licencia **MIT**. Puedes usarlo libremente para proyectos personales o comerciales.

---

## 👨‍💻 Autor

Creado por **Ronald Garavito**

### Conecta conmigo:
- GitHub: [@ronaldgaravito](https://github.com/ronaldgaravito)
- Email: ronaldgaravito687@gmail.com

---

## ❓ Preguntas Frecuentes

**P: ¿Por qué usar Bcrypt en lugar de guardar contraseñas directamente?**  
R: Bcrypt es mucho más seguro. Si alguien roba la base de datos, las contraseñas están protegidas.

**P: ¿Cuánto tiempo dura válido un token JWT?**  
R: 1 hora. Después, el usuario debe hacer login nuevamente.

**P: ¿Puedo cambiar el puerto 3000?**  
R: Sí, modifica la variable `PORT` en el archivo `.env`.

**P: ¿Qué pasa si olvido el `JWT_SECRET`?**  
R: Todos los tokens existentes dejarán de funcionar. Cámbialo solo en caso de emergencia.

---

**¡Gracias por usar Authentication API! Si tienes dudas, abre un Issue en GitHub.** 
