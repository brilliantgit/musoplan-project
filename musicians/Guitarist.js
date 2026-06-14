const Musician = require("./Musician");

class Guitarist extends Musician {
  /**
   * Creates a Guitarist.
   * @param {string} name - Musician name.
   * @param {number} yearsPlaying - Years playing guitar.
   * @param {number} hourlyRate - Hourly rate.
   */
  constructor(name, yearsPlaying, hourlyRate) {
    super(name, yearsPlaying, hourlyRate, "Guitarist");
  }

  /**
   * Returns an interesting fact about guitarists.
   * @returns {string}
   */
  describeInterestingFact() {
    return "The more strings you have, the better you are.";
  }
}

module.exports = Guitarist;