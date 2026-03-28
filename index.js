import express from 'express';
import { db } from './firebase.js';
import { ref, set, get, child } from 'firebase/database';

const app = express();
app.use(express.json());
app.use(express.static('.'));


// Guardar película
app.post('/pelicula', async (req, res) => {
  const { id, nombre, estreno } = req.body;

  try {
    await set(ref(db, 'peliculas/' + id), {
      nombre,
      estreno,
    });

    res.send('Película guardada');
  } catch (error) {
    res.status(500).send(error);
  }
});


//Obtener películas
app.get('/peliculas', async (req, res) => {
  try {
    const snapshot = await get(ref(db, 'peliculas'));

    if (snapshot.exists()) {
      res.json(snapshot.val());
    } else {
      res.json({});
    }
  } catch (error) {
    res.status(500).send(error);
  }
});


app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000');
});