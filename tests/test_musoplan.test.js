const Guitarist = require("../musicians/Guitarist");
const Bassist = require("../musicians/Bassist");
const Percussionist = require("../musicians/Percussionist");
const Flautist = require("../musicians/Flautist");
const Troupe = require("../models/Troupe");

describe("MusoPlan Automated Tests", () => {
  test("Test1: create a valid bassist", () => {
    const bassist = new Bassist("Tom Cat", 5, 55);

    expect(bassist.name).toBe("Tom Cat");
    expect(bassist.yearsPlaying).toBe(5);
    expect(bassist.hourlyRate).toBe(55);
    expect(bassist.instrument).toBe("Bassist");
  });

  test("Test2: validate musician interesting facts", () => {
    const guitarist = new Guitarist("Jimmy", 5, 60);
    const bassist = new Bassist("Kevin", 4, 55);
    const percussionist = new Percussionist("Mike", 8, 70);
    const flautist = new Flautist("Sarah", 6, 65);

    expect(guitarist.describeInterestingFact()).toBe(
      "The more strings you have, the better you are."
    );

    expect(bassist.describeInterestingFact()).toBe(
      "Everyone loves a bassist."
    );

    expect(percussionist.describeInterestingFact()).toBe(
      "Me drum."
    );

    expect(flautist.describeInterestingFact()).toBe(
      "1989 heavy metal instrument of the year."
    );
  });

  test("Test3: create a valid troupe", () => {
    const troupe = new Troupe("ABC Band", "rock", 2);

    expect(troupe.name).toBe("ABC Band");
    expect(troupe.genre).toBe("rock");
    expect(troupe.minimumDuration).toBe(2);
    expect(troupe.musicians.length).toBe(0);
  });

  test("Test4: add musician to troupe", () => {
    const troupe = new Troupe("ABC Band", "rock", 2);
    const guitarist = new Guitarist("Jimmy", 5, 60);

    const result = troupe.addMusician(guitarist);

    expect(result).toBe(true);
    expect(troupe.musicians.length).toBe(1);
    expect(troupe.musicians[0].name).toBe("Jimmy");
  });

  test("Test5: reject musician with hourly rate of 50 or below", () => {
    const troupe = new Troupe("ABC Band", "rock", 2);
    const guitarist = new Guitarist("Tom", 3, 50);

    const result = troupe.addMusician(guitarist);

    expect(result).toBe(false);
    expect(troupe.musicians.length).toBe(0);
  });

  test("Test6: calculate troupe hourly rate", () => {
    const troupe = new Troupe("ABC Band", "rock", 2);

    troupe.addMusician(new Guitarist("Jimmy", 5, 60));
    troupe.addMusician(new Bassist("Kevin", 4, 55));
    troupe.addMusician(new Flautist("Sarah", 6, 65));
    troupe.addMusician(new Percussionist("Mike", 8, 70));

    expect(troupe.calculateHourlyRate()).toBe(250);
  });

  test("Test7: provide summary description", () => {
    const troupe = new Troupe("ABC Band", "rock", 2);

    troupe.addMusician(new Guitarist("Jimmy", 5, 60));
    troupe.addMusician(new Bassist("Kevin", 4, 55));

    const summary = troupe.summaryDescription();

    expect(summary).toContain("Troupe Name: ABC Band");
    expect(summary).toContain("Genre: rock");
    expect(summary).toContain("Total Hourly Rate: $115");
  });

  test("Test8: provide detailed description", () => {
    const troupe = new Troupe("ABC Band", "rock", 2);

    troupe.addMusician(new Guitarist("Jimmy", 5, 60));

    const details = troupe.detailedDescription();

    expect(details).toContain("Jimmy");
    expect(details).toContain("Guitarist");
    expect(details).toContain("The more strings you have, the better you are.");
  });

  test("Test9: validate troupe genre using real Troupe method", () => {
    const troupe = new Troupe("ABC Band", "rock", 2);

    expect(troupe.isValidGenre("rock")).toBe(true);
    expect(troupe.isValidGenre("jazz")).toBe(true);
    expect(troupe.isValidGenre("pop")).toBe(true);
    expect(troupe.isValidGenre("country")).toBe(false);
  });

  test("Test10: validate troupe duration using real Troupe method", () => {
    const troupe = new Troupe("ABC Band", "rock", 2);

    expect(troupe.isValidDuration(0.5)).toBe(true);
    expect(troupe.isValidDuration(3)).toBe(true);
    expect(troupe.isValidDuration(0.4)).toBe(false);
    expect(troupe.isValidDuration(3.1)).toBe(false);
  });
});
