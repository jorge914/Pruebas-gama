const fs = require("fs");
const path = require("path");
const MessageValidator = require("./solution");

function main() {
  try {
    const inputPath = path.join(__dirname, "input.txt");

    if (!fs.existsSync(inputPath)) {
      console.error("Error: No se encontró el archivo input.txt");
      return;
    }

    const data = fs.readFileSync(inputPath, "utf8");

    const lines = data
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    if (lines.length < 4) {
      console.error(
        "Error: El archivo de entrada no tiene el formato correcto.",
      );
      return;
    }

    const inst1 = lines[1];
    const inst2 = lines[2];
    const message = lines[3];

    const result = MessageValidator.validate(inst1, inst2, message);

    console.log(result.res1);
    console.log(result.res2);
  } catch (error) {
    console.error("Error crítico durante la ejecución:", error.message);
  }
}

main();
