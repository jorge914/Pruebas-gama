const fs = require("fs");
const path = require("path");
const TournamentManager = require("./solution");

function main() {
  try {
    const inputPath = path.join(__dirname, "input.txt");
    if (!fs.existsSync(inputPath)) return;

    const data = fs.readFileSync(inputPath, "utf8");
    const lines = data
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);

    const numRondas = parseInt(lines[0]);
    const rounds = [];

    for (let i = 1; i <= numRondas; i++) {
      const scores = lines[i].split(/\s+/).map(Number);
      rounds.push(scores);
    }

    const result = TournamentManager.getWinner(rounds);

    console.log(`${result.leader} ${result.maxLead}`);
  } catch (error) {
    console.error("Error procesando el torneo:", error.message);
  }
}

main();
