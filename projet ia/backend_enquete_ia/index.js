import express from 'express';
import cors from 'cors';
import { exec } from 'child_process';
import { promisify } from 'util';

const app = express();
const PORT = 5000;
const fichier = 'enquete.pl';
const execAsync = promisify(exec);

app.use(cors());
app.use(express.json());

async function lancerEnquete(fichier, requete) {
  try {
    const { stdout, stderr } = await execAsync(`swipl -q -s ${fichier} -g "${requete}" -t halt`);
    if (stderr) console.error(stderr);
    return stdout.trim();
  } catch (err) {
    console.error(err);
    return `Erreur: ${err.message}`;
  }
}

app.post('/enquete', async (req, res) => {
  const { suspect, crime } = req.body;
  if (!suspect || !crime) return res.status(400).json({ error: 'Paramètres manquants' });

  const isguilty = await lancerEnquete(fichier, `crime(${suspect}, ${crime})`);
  res.json({ isguilty });
});

app.listen(PORT, () => console.log(`Serveur sur port ${PORT}`));
