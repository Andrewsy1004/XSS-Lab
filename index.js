
import express from 'express';
import helmet from 'helmet';

import vulnerableRoutes from './routes/vulnerableRoutes.mjs';
import secureRoutes from './routes/secureRoutes.mjs';

const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static('public'));

app.use('/vulnerable', vulnerableRoutes);

// Helmet solo para /seguro
app.use('/seguro', helmet(), secureRoutes);

// redirect root a seguro
app.get('/', (req, res) => res.redirect('/seguro'));

app.listen(port, () => {
  console.log(`XSS Demo Lab corriendo en http://localhost:${port}`);
});
