const Musician = require("./Musician");

class Flautist extends Musician {
  /**
   * Creates a Flautist.
   * @param {string} name - Musician name.
   * @param {number} yearsPlaying - Years playing flute.
   * @param {number} hourlyRate - Hourly rate.
   */
  constructor(name, yearsPlaying, hourlyRate) {
    super(name, yearsPlaying, hourlyRate, "Flautist");
  }

  /**
   * Returns an interesting fact about flautists.
   * @returns {string}
   */
  describeInterestingFact() {
    return "1989 heavy metal instrument of the year.";
  }
}

module.exports = Flautist;