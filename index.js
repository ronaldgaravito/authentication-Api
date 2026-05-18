require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const sequelize = require('./config/db');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

// Rutas
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.json({ message: "API de Autenticación con SQL Funcionando" });
});

const PORT = process.env.PORT || 3000;

// Sincronizar Base de Datos y Arrancar
sequelize.sync({ force: false }).then(() => {
    console.log('Base de datos sincronizada');
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en puerto ${PORT}`);
    });
}).catch(err => {
    console.error('Error al conectar la base de datos:', err);
});
