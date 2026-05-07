class TournamentManager {
  static getWinner(rounds) {
    let score1 = 0;
    let score2 = 0;
    let maxLead = 0;
    let leader = 0;

    for (const [p1, p2] of rounds) {
      score1 += p1;
      score2 += p2;

      const currentLead = Math.abs(score1 - score2);
      const currentLeader = score1 > score2 ? 1 : 2;

      if (currentLead > maxLead) {
        maxLead = currentLead;
        leader = currentLeader;
      }
    }

    return { leader, maxLead };
  }
}

module.exports = TournamentManager;
