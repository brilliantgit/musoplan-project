class Troupe {
  constructor(name, genre, minimumDuration) {
    this.name = name;
    this.genre = genre;
    this.minimumDuration = minimumDuration;
    this.musicians = [];
  }

  isValidName(name) {
    return name.length >= 3 && name.length <= 30;
  }

  isValidGenre(genre) {
    return genre === "rock" || genre === "jazz" || genre === "pop";
  }

  isValidDuration(duration) {
    return duration >= 0.5 && duration <= 3;
  }

  addMusician(musician) {
    if (this.musicians.length < 5 && musician.hourlyRate > 50) {
      this.musicians.push(musician);
      return true;
    } else {
      return false;
    }
  }

  calculateHourlyRate() {
    let total = 0;

    for (let musician of this.musicians) {
      total = total + musician.hourlyRate;
    }

    return total;
  }

  /**
   * Calculates deployment cost.
   * @param {number} hours - Number of hours booked.
   * @returns {number}
   */
  calculateDeploymentCost(hours) {
    return this.calculateHourlyRate() * hours;
  }

  summaryDescription() {
    let output = `Troupe Name: ${this.name}\n`;
    output = output + `Genre: ${this.genre}\n`;
    output = output + `Minimum Duration: ${this.minimumDuration} hours\n`;
    output = output + `Total Hourly Rate: $${this.calculateHourlyRate()}\n`;

    return output;
  }

  detailedDescription() {
    let output = this.summaryDescription();

    for (let musician of this.musicians) {
      output = output + musician.introduce() + "\n";
      output = output + musician.describeInterestingFact() + "\n";
    }

    return output;
  }
}

module.exports = Troupe;
