// Limpia la caché de build de Next.js para evitar CSS/estilos obsoletos
// cuando Vercel restaura la caché de un despliegue anterior.
const fs = require("fs");
const path = require("path");

const cacheDir = path.join(process.cwd(), ".next", "cache");
fs.rmSync(cacheDir, { recursive: true, force: true });
