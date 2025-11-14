// run-tailwind.mjs (version corrigée pour Windows)
import { exec } from 'child_process';
import path from 'path';

// Construit un chemin compatible avec Windows : node_modules\tailwindcss\lib\cli.js
const tailwindCliPath = path.join('node_modules', 'tailwindcss', 'lib', 'cli.js');

// La commande exécute le script CLI de Tailwind avec Node.js
const command = `node ${tailwindCliPath} init -p`;

console.log(`Exécution de la commande : ${command}`);

exec(command, (error, stdout, stderr) => {
  if (error) {
    console.error(`\n--- ERREUR ---`);
    console.error(`Message : ${error.message}`);
    return;
  }
  if (stderr) {
    console.error(`\n--- ERREUR (stderr) ---`);
    console.error(stderr);
    return;
  }
  console.log(`\n--- SUCCÈS ---`);
  console.log(stdout);
  console.log("✅ Les fichiers de configuration de Tailwind ont été créés !");
});
