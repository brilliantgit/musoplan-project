class Musician {
  /**
   * Creates a musician.
   * @param {string} name - Musician name.
   * @param {number} yearsPlaying - Years playing the instrument.
   * @param {number} hourlyRate - Hourly rate.
   * @param {string} instrument - Instrument played.
   */
  constructor(name, yearsPlaying, hourlyRate, instrument) {
    this.name = name;
    this.yearsPlaying = yearsPlaying;
    this.hourlyRate = hourlyRate;
    this.instrument = instrument;
  }

  /**
   * Returns an interesting fact about the musician.
   * Child classes override this method.
   * @returns {string}
   */
  describeInterestingFact() {
    return "Musicians are creative people.";
  }

  /**
   * Introduces the musician.
   * @returns {string}
   */
  introduce() {
    return `My name is ${this.name}. I am a ${this.instrument}. I have been playing for ${this.yearsPlaying} years. My hourly rate is $${this.hourlyRate}. Interesting fact: ${this.describeInterestingFact()}`;
  }
}

module.exports = Musician;