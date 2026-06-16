const Musician = require("./Musician");

class Bassist extends Musician {
  /**
   * Creates a Bassist.
   * @param {string} name - Musician name.
   * @param {number} yearsPlaying - Years playing bass.
   * @param {number} hourlyRate - Hourly rate.
   */
  constructor(name, yearsPlaying, hourlyRate) {
    super(name, yearsPlaying, hourlyRate, "Bassist");
  }

  /**
   * Returns an interesting fact about bassists.
   * @returns {string}
   */
  describeInterestingFact() {
    return "Everyone loves a bassist.";
  }
}

module.exports = Bassist;