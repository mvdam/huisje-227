import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Contact from "./pages/Contact";
import Reserveren from "./pages/Reserveren";
import * as pricing from "./data/pricing";
import reservations from "../website-content/reservations.json";

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2026, 9, 21, 12));
  vi.spyOn(window, "open").mockReturnValue(null);
});
afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); });

function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } });
}
function fillContact() {
  change("Naam", "Zoë & René");
  change("Telefoon", "0612345678");
  change("E-mail", "zoe@example.com");
}
function renderBooking() {
  render(<MemoryRouter><Reserveren /></MemoryRouter>);
  fillContact();
  change("Aankomst", "2027-07-31");
  change("Vertrek", "2027-08-07");
}
function openedMessage(): string {
  expect(window.open).toHaveBeenCalledTimes(1);
  const [url, target, features] = vi.mocked(window.open).mock.calls[0];
  const parsed = new URL(String(url));
  expect(parsed.origin).toBe("https://wa.me");
  expect(parsed.pathname).toBe("/31651190382");
  expect([...parsed.searchParams.keys()]).toEqual(["text"]);
  expect(target).toBe("_blank");
  expect(features).toBe("noopener,noreferrer");
  return parsed.searchParams.get("text")!;
}

test("contact opens the correct recipient with intact details and encoded special characters", () => {
  render(<MemoryRouter><Contact /></MemoryRouter>);
  fillContact();
  const message = "Hoi! Café & tuin?\nMeer info: https://example.com/?a=1&text=ander #☀️";
  change("Bericht", message);
  fireEvent.click(screen.getByRole("button", { name: "Verstuur via WhatsApp" }));
  const prepared = openedMessage();
  expect(prepared).toContain("Contactvraag vakantiehuis 227");
  expect(prepared).toContain("Naam: Zoë & René");
  expect(prepared).toContain("Telefoon: 0612345678");
  expect(prepared).toContain("E-mail: zoe@example.com");
  expect(prepared).toContain(`Bericht: ${message}`);
  expect(screen.getByRole("status")).toHaveTextContent("druk daar op Verzenden");
  expect(screen.getByRole("link", { name: "Open WhatsApp" })).toHaveAttribute("href", String(vi.mocked(window.open).mock.calls[0][0]));
  expect(screen.getByLabelText("Bericht")).toHaveValue(message);
  expect(screen.getByRole("link", { name: "06 5119 0382" })).toHaveAttribute("href", "tel:+31651190382");
  expect(screen.getByRole("link", { name: "vakantieopdebongerd@proton.me" })).toBeInTheDocument();
  change("Bericht", "Nieuwe vraag");
  expect(screen.queryByRole("link", { name: "Open WhatsApp" })).not.toBeInTheDocument();
});

test.each(["missing", "invalid email"])("contact blocks %s fields before opening WhatsApp", (scenario) => {
  render(<MemoryRouter><Contact /></MemoryRouter>);
  if (scenario === "invalid email") {
    fillContact(); change("Bericht", "Vraag"); change("E-mail", "geen-email");
  }
  fireEvent.submit(screen.getByRole("form", { name: "Contactformulier" }));
  expect(window.open).not.toHaveBeenCalled();
  expect(screen.getByRole("alert")).toHaveTextContent("verplichte velden");
});

test("booking includes current form values, seasonal price and conditions without changing reservations", () => {
  const snapshot = JSON.stringify(reservations);
  renderBooking();
  change("Volwassenen", "1"); change("Kinderen", "2"); change("Baby", "1");
  change("Opmerkingen", "Graag een bedje & informatie.\nDank je!");
  // Edit the initial selection: the message must use the updated off-peak price.
  change("Aankomst", "2027-09-11"); change("Vertrek", "2027-09-18");
  fireEvent.click(screen.getByRole("button", { name: "Aanvragen via WhatsApp" }));
  const message = openedMessage();
  for (const text of ["Reserveringsaanvraag vakantiehuis 227", "Naam: Zoë & René", "Telefoon: 0612345678", "E-mail: zoe@example.com", "Aankomst: 2027-09-11", "Vertrek: 2027-09-18", "Volwassenen: 1", "Kinderen: 2", "Baby’s: 1", "Aantal nachten: 7", "1.125", "€300", "Eindschoonmaak: Nee", "Graag een bedje & informatie.\nDank je!"]) {
    expect(message).toContain(text);
  }
  expect(message).not.toContain("2027-07-31");
  expect(screen.getByLabelText("Naam")).toHaveValue("Zoë & René");
  expect(screen.getByLabelText("Aankomst")).toHaveValue("2027-09-11");
  expect(screen.getByText(/geen verzending of boeking bevestigd/)).toBeInTheDocument();
  expect(JSON.stringify(reservations)).toBe(snapshot);
});

test("calendar selection is used in the booking message, including default guest counts and optional comments", () => {
  renderBooking();
  fireEvent.click(screen.getByRole("button", { name: /21 aug.*28 aug/ }));
  fireEvent.click(screen.getByRole("button", { name: "Aanvragen via WhatsApp" }));
  const message = openedMessage();
  expect(message).toContain("Aankomst: 2027-08-21");
  expect(message).toContain("Vertrek: 2027-08-28");
  expect(message).toContain("1.500");
  expect(message).toContain("Volwassenen: 2");
  expect(message).toContain("Kinderen: 0");
  expect(message).toContain("Baby’s: 0");
  expect(message).toContain("Opmerkingen: Geen");
});

test.each([
  ["conflicting", "2027-07-10", "2027-07-17"],
  ["unknown year", "2031-07-12", "2031-07-19"],
  ["outside season", "2027-11-06", "2027-11-13"],
  ["reversed", "2027-07-24", "2027-07-17"],
  ["same day", "2027-07-24", "2027-07-24"],
  ["incomplete", "2027-07-24", ""],
  ["past", "2026-09-05", "2026-09-12"],
])("booking blocks %s dates", (_, start, end) => {
  renderBooking(); change("Aankomst", start); change("Vertrek", end);
  fireEvent.submit(screen.getByRole("form", { name: "Reserveringsformulier" }));
  expect(window.open).not.toHaveBeenCalled();
  expect(screen.getAllByRole("alert").length).toBeGreaterThan(0);
});

test("booking blocks missing contact details and invalid email", () => {
  renderBooking(); change("E-mail", "invalid");
  fireEvent.submit(screen.getByRole("form", { name: "Reserveringsformulier" }));
  expect(window.open).not.toHaveBeenCalled();
  change("E-mail", "zoe@example.com"); change("Naam", "");
  fireEvent.submit(screen.getByRole("form", { name: "Reserveringsformulier" }));
  expect(window.open).not.toHaveBeenCalled();
});

test("available dates with no calculable price cannot be submitted", () => {
  vi.spyOn(pricing, "getStayPrice").mockReturnValue(null);
  renderBooking();
  fireEvent.submit(screen.getByRole("form", { name: "Reserveringsformulier" }));
  expect(window.open).not.toHaveBeenCalled();
  expect(screen.getByRole("alert")).toHaveTextContent("huurprijs");
});

test("contact can be submitted without a phone number and omits the empty message line", () => {
  render(<MemoryRouter><Contact /></MemoryRouter>);
  change("Naam", "Zoë");
  change("E-mail", "zoe@example.com");
  change("Bericht", "Is het huisje beschikbaar?");
  expect(screen.getByLabelText("Telefoon")).not.toBeRequired();
  expect(screen.getByLabelText("Telefoon")).toHaveAccessibleDescription("Optioneel");
  fireEvent.click(screen.getByRole("button", { name: "Verstuur via WhatsApp" }));
  const message = openedMessage();
  expect(message).toContain("Is het huisje beschikbaar?");
  expect(message).not.toContain("Telefoon:");
});


test("optional cleaning updates the displayed total and WhatsApp message exactly once", () => {
  renderBooking();
  const cleaning = screen.getByRole("checkbox", { name: /Optionele eindschoonmaak/ });
  expect(cleaning).not.toBeChecked();
  expect(screen.getByText(/Totale huurprijs:/)).toHaveTextContent("1.500");
  fireEvent.click(cleaning);
  expect(screen.getByText(/Totale huurprijs:/)).toHaveTextContent("1.550");
  expect(screen.getByText(/Inclusief eindschoonmaak/)).toBeInTheDocument();
  fireEvent.click(cleaning);
  expect(screen.getByText(/Totale huurprijs:/)).toHaveTextContent("1.500");
  fireEvent.click(cleaning);
  change("Aankomst", "2027-09-11");
  change("Vertrek", "2027-09-25");
  expect(screen.getByText(/Totale huurprijs:/)).toHaveTextContent("2.300");
  fireEvent.click(screen.getByRole("button", { name: "Aanvragen via WhatsApp" }));
  const message = openedMessage();
  expect(message).toContain("Eindschoonmaak: Ja");
  expect(message).toContain("inbegrepen");
  expect(message).toContain("2.300");
  expect(message).not.toContain("eventuele eindschoonmaak");
});
