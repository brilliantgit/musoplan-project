const Musician = require("./Musician");

class Percussionist extends Musician {
  /**
   * Creates a Percussionist.
   * @param {string} name - Musician name.
   * @param {number} yearsPlaying - Years playing percussion.
   * @param {number} hourlyRate - Hourly rate.
   */
  constructor(name, yearsPlaying, hourlyRate) {
    super(name, yearsPlaying, hourlyRate, "Percussionist");
  }

  /**
   * Returns an interesting fact about percussionists.
   * @returns {string}
   */
  describeInterestingFact() {
    return "Me drum.";
  }
}

module.exports = Percussionist;