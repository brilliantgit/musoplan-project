const Guitarist = require("../musicians/Guitarist");
const Bassist = require("../musicians/Bassist");
const Troupe = require("../models/Troupe");

test("adds musician to troupe", () => {
  const troupe = new Troupe("ABC", "rock", 2);
  const guitarist = new Guitarist("Jimmy", 5, 60);

  troupe.addMusician(guitarist);

  expect(troupe.musicians.length).toBe(1);
});

test("calculates troupe hourly rate", () => {
  const troupe = new Troupe("ABC", "rock", 2);

  troupe.addMusician(new Guitarist("Jimmy", 5, 60));
  troupe.addMusician(new Bassist("Kevin", 7, 55));

  expect(troupe.calculateHourlyRate()).toBe(115);
});

test("does not add musician if hourly rate is 50 or less", () => {
  const troupe = new Troupe("ABC", "rock", 2);
  const guitarist = new Guitarist("Tom", 3, 50);

  const result = troupe.addMusician(guitarist);

  expect(result).toBe(false);
  expect(troupe.musicians.length).toBe(0);
});

test("validates troupe genre", () => {
  const troupe = new Troupe("ABC", "rock", 2);

  expect(troupe.isValidGenre("rock")).toBe(true);
  expect(troupe.isValidGenre("jazz")).toBe(true);
  expect(troupe.isValidGenre("pop")).toBe(true);
  expect(troupe.isValidGenre("country")).toBe(false);
});

test("validates troupe name length", () => {
  const troupe = new Troupe("ABC", "rock", 2);

  expect(troupe.isValidName("ABC")).toBe(true);
  expect(troupe.isValidName("ab")).toBe(false);
});

test("calculates deployment cost", () => {
  const troupe = new Troupe("ABC", "rock", 2);

  troupe.addMusician(new Guitarist("Jimmy", 5, 60));
  troupe.addMusician(new Bassist("Kevin", 7, 55));

  expect(troupe.calculateDeploymentCost(3)).toBe(345);
});