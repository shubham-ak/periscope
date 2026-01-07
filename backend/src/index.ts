import 'dotenv/config';
import express from 'express';
import bodyParser from 'body-parser';
import exampleRoutes from './routes/exampleRoutes';


const app = express();

app.use(bodyParser.json());

app.use('/api/items', exampleRoutes);

app.get('/', (_req, res) => res.json({ message: 'XDR Backend running' }));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on http://localhost:${port}`);
});
