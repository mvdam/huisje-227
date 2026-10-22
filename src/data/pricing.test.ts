import { getStayPrice } from "./pricing";

test("prices full weeks and partial weeks by calendar night", () => {
  expect(getStayPrice("2027-04-02", "2027-04-09")).toEqual({ nights: 7, total: 1125 });
  expect(getStayPrice("2027-04-02", "2027-04-16")).toEqual({ nights: 14, total: 2250 });
  expect(getStayPrice("2027-04-02", "2027-04-05")).toEqual({ nights: 3, total: 482.14 });
  expect(getStayPrice("2027-03-27", "2027-03-29")).toEqual({ nights: 2, total: 321.43 });
  expect(getStayPrice("2027-10-30", "2027-11-01")).toEqual({ nights: 2, total: 428.57 });
});

test("does not quote incomplete, invalid, or reversed date selections", () => {
  expect(getStayPrice("", "2027-04-09")).toBeNull();
  expect(getStayPrice("2027-02-30", "2027-04-09")).toBeNull();
  expect(getStayPrice("2027-04-09", "2027-04-09")).toBeNull();
  expect(getStayPrice("2027-04-09", "2027-04-02")).toBeNull();
});

test("school holidays across all Dutch regions use full price, other nights use 75%", () => {
  expect(getStayPrice("2027-07-10", "2027-07-17")).toEqual({ nights: 7, total: 1500 });
  expect(getStayPrice("2027-08-30", "2027-09-06")).toEqual({ nights: 7, total: 1500 });
  expect(getStayPrice("2027-09-06", "2027-09-13")).toEqual({ nights: 7, total: 1125 });
  expect(getStayPrice("2027-07-09", "2027-07-11")).toEqual({ nights: 2, total: 375 });
  expect(getStayPrice("2027-09-05", "2027-09-07")).toEqual({ nights: 2, total: 375 });
  expect(getStayPrice("2027-07-09", "2027-09-07")).toEqual({ nights: 60, total: 12750 });
  expect(getStayPrice("2027-12-30", "2028-01-02")).toEqual({ nights: 3, total: 642.86 });
  expect(getStayPrice("2031-07-01", "2031-07-08")).toBeNull();
});

test.each([
  ["voorjaar Zuid", "2027-02-13", "2027-02-20"],
  ["voorjaar Noord/Midden", "2027-02-20", "2027-02-27"],
  ["mei", "2027-04-24", "2027-05-01"],
  ["herfst Noord/Midden", "2027-10-16", "2027-10-23"],
  ["herfst Zuid", "2027-10-23", "2027-10-30"],
  ["kerst", "2027-12-25", "2028-01-01"],
  ["kerst vervolg", "2028-01-01", "2028-01-08"],
])("%s is high season at EUR 1500 per week", (_, start, end) => {
  expect(getStayPrice(start, end)).toEqual({ nights: 7, total: 1500 });
});

test("holiday boundaries, off-peak rate, optional May week and incomplete future calendar", () => {
  expect(getStayPrice("2027-04-23", "2027-04-25")).toEqual({ nights: 2, total: 375 });
  expect(getStayPrice("2027-05-02", "2027-05-04")).toEqual({ nights: 2, total: 375 });
  expect(getStayPrice("2027-05-03", "2027-05-10")).toEqual({ nights: 7, total: 1125 });
  expect(getStayPrice("2027-03-20", "2027-04-03")).toEqual({ nights: 14, total: 2250 });
  expect(getStayPrice("2030-09-02", "2030-09-09")).toBeNull();
  expect(getStayPrice("2025-12-27", "2026-01-03")).toBeNull();
});


test("cleaning adds a flat fee per stay only when selected and requires valid dates", () => {
  expect(getStayPrice("2027-07-17", "2027-07-24", true)).toEqual({ nights: 7, total: 1550 });
  expect(getStayPrice("2027-09-11", "2027-09-25", true)).toEqual({ nights: 14, total: 2300 });
  expect(getStayPrice("2027-09-11", "2027-09-25", false)).toEqual({ nights: 14, total: 2250 });
  expect(getStayPrice("", "2027-07-24", true)).toBeNull();
  expect(getStayPrice("2031-07-17", "2031-07-24", true)).toBeNull();
});
