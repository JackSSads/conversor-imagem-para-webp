import { readdir, readFile, mkdir } from "fs/promises";
import sharp from "sharp";
import path from "path";

async function convertToWebp(inputDir, outputDir, quality = 80) {
  try {
    // Cria a pasta de saída (e subpastas)
    await mkdir(outputDir, { recursive: true });

    const files = await readdir(inputDir);

    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      if (![".jpg", ".jpeg", ".png"].includes(ext)) continue;

      const inputPath = path.join(inputDir, file);
      const outputName = file.replace(ext, ".webp");
      const outputPath = path.join(outputDir, outputName);

      const buffer = await readFile(inputPath);

      await sharp(buffer)
        .webp({ quality: quality })
        .toFile(outputPath);

      console.log(`Convertido: ${file} → ${outputName}`);
    }

    console.log("✔ Finalizado.");
  } catch (err) {
    console.error("Erro:", err.message);
  }
}

// 🔧 CONFIGURAÇÃO
const page = [
  "catamara",
  "cilindro",
  "logos",
  "parrachos",
  "quadriciclo",
  "snorkel"
]; // pasta dentro de input"

const quality = 60; // qualidade do webp (0-100)

page.forEach(p => {
  convertToWebp(`./input/${p}`, `./output/${p}`, quality);
});
