import { readdirSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import PhotoSlider from "./components/PhotoSlider";
import { PHOTOS } from "./data/photos";
import App from "./App";

const samples = [
  { src: "/one.jpg", alt: "Tuin van het huisje" },
  { src: "/two.jpg", alt: "Woonkamer" },
  { src: "/three.jpg", alt: "Zwembad" },
];

test("the built photo list contains every supported file in natural filename order", () => {
  const files = readdirSync("public/images/slider", { withFileTypes: true })
    .filter((file) => file.isFile() && /\.(jpe?g|png|webp|avif)$/i.test(file.name))
    .map((file) => file.name)
    .sort((a, b) => a.localeCompare(b, "nl", { numeric: true }));
  expect(PHOTOS.map((photo) => decodeURIComponent(photo.src.split("/").at(-1)!))).toEqual(files);
  expect(new Set(PHOTOS.map((photo) => photo.src)).size).toBe(files.length);
  expect(PHOTOS.every((photo) => photo.alt.length > 10)).toBe(true);
  expect(files.indexOf("slider-2.jpeg")).toBeLessThan(files.indexOf("slider-10.jpeg"));
});

test("buttons, counter and keyboard navigation wrap without moving focus", () => {
  render(<PhotoSlider photos={samples} />);
  const slider = screen.getByRole("region", { name: "Fotoslider" });
  const next = screen.getByRole("button", { name: "Volgende foto" });
  expect(screen.getByRole("status")).toHaveTextContent("Foto 1 van 3");
  fireEvent.click(screen.getByRole("button", { name: "Vorige foto" }));
  expect(screen.getByRole("img")).toHaveAttribute("src", "/three.jpg");
  expect(screen.getByRole("status")).toHaveTextContent("Foto 3 van 3");
  next.focus();
  fireEvent.click(next);
  expect(screen.getByRole("img")).toHaveAttribute("alt", "Tuin van het huisje");
  fireEvent.keyDown(next, { key: "ArrowRight" });
  expect(screen.getByRole("img")).toHaveAttribute("src", "/two.jpg");
  expect(next).toHaveFocus();
  fireEvent.keyDown(slider, { key: "ArrowLeft" });
  expect(screen.getByRole("status")).toHaveTextContent("Foto 1 van 3");
  fireEvent.keyDown(document.body, { key: "ArrowRight" });
  expect(screen.getByRole("status")).toHaveTextContent("Foto 1 van 3");
});

test("touch swipes navigate horizontally while vertical gestures and taps do not", () => {
  const { container } = render(<PhotoSlider photos={samples} />);
  const frame = container.querySelector(".photo-slider-frame")!;
  function swipe(x: number, y: number) {
    fireEvent.touchStart(frame, { touches: [{ clientX: 100, clientY: 100 }] });
    fireEvent.touchEnd(frame, { changedTouches: [{ clientX: x, clientY: y }] });
  }
  swipe(20, 105);
  expect(screen.getByRole("status")).toHaveTextContent("Foto 2 van 3");
  swipe(190, 100);
  expect(screen.getByRole("status")).toHaveTextContent("Foto 1 van 3");
  swipe(110, 200); swipe(95, 95);
  expect(screen.getByRole("status")).toHaveTextContent("Foto 1 van 3");
  fireEvent.touchStart(frame, { touches: [{ clientX: 100, clientY: 100 }] });
  fireEvent.touchCancel(frame);
  fireEvent.touchEnd(frame, { changedTouches: [{ clientX: 10, clientY: 100 }] });
  expect(screen.getByRole("status")).toHaveTextContent("Foto 1 van 3");
});

test("an empty collection shows a message without controls", () => {
  render(<PhotoSlider photos={[]} />);
  expect(screen.getByText("Er zijn nog geen foto’s beschikbaar.")).toBeInTheDocument();
  expect(screen.queryByRole("button")).not.toBeInTheDocument();
});

test("a single image has a 1 of 1 counter and disabled navigation", () => {
  render(<PhotoSlider photos={samples.slice(0, 1)} />);
  expect(screen.getByRole("status")).toHaveTextContent("Foto 1 van 1");
  screen.getAllByRole("button").forEach((button) => expect(button).toBeDisabled());
});

test("a failed image does not block navigation or loop its failing request", () => {
  render(<PhotoSlider photos={samples} />);
  fireEvent.error(screen.getByRole("img"));
  expect(screen.getByText(/Deze foto kon niet worden geladen/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Volgende foto" }));
  expect(screen.getByRole("img")).toHaveAttribute("src", "/two.jpg");
  fireEvent.click(screen.getByRole("button", { name: "Vorige foto" }));
  expect(screen.queryByRole("img")).not.toBeInTheDocument();
});

test("photo route loads directly with shared layout, metadata and active mobile menu link", () => {
  window.history.replaceState({}, "", "/fotos");
  render(<App />);
  expect(screen.getByRole("heading", { name: "Foto’s", level: 1 })).toBeInTheDocument();
  expect(document.title).toBe("Foto’s | Vakantie op de Bongerd");
  expect(document.head.querySelector('link[rel="canonical"]')).toHaveAttribute("href", "https://www.vakantieopdebongerd.nl/fotos/");
  expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  const link = screen.getByRole("link", { name: "Foto’s" });
  expect(link).toHaveAttribute("href", "/fotos/");
  expect(link).toHaveAttribute("aria-current", "page");
  const toggle = screen.getByRole("button", { name: "Navigatiemenu" });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  fireEvent.click(link);
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(screen.getByRole("status")).toHaveTextContent(`Foto 1 van ${PHOTOS.length}`);
  window.history.replaceState({}, "", "/");
});

test("mouse drag navigates without native image dragging", () => {
  const { container } = render(<PhotoSlider photos={samples} />);
  const frame = container.querySelector(".photo-slider-frame")!;
  expect(screen.getByRole("img")).toHaveAttribute("draggable", "false");
  fireEvent.mouseDown(frame, { button: 0, clientX: 200, clientY: 100 });
  fireEvent.mouseUp(frame, { clientX: 50, clientY: 100 });
  expect(screen.getByRole("status")).toHaveTextContent("Foto 2 van 3");
  fireEvent.mouseDown(frame, { button: 0, clientX: 50, clientY: 100 });
  fireEvent.mouseUp(frame, { clientX: 200, clientY: 100 });
  expect(screen.getByRole("status")).toHaveTextContent("Foto 1 van 3");
});

test("trackpad navigates once per horizontal gesture and ignores vertical scrolling and zoom", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  try {
    vi.setSystemTime(1000);
    const { container } = render(<PhotoSlider photos={samples} />);
    const frame = container.querySelector(".photo-slider-frame")!;
    fireEvent.wheel(frame, { deltaX: 30, deltaY: 0 });
    fireEvent.wheel(frame, { deltaX: 30, deltaY: 0 });
    fireEvent.wheel(frame, { deltaX: 100, deltaY: 0 });
    expect(screen.getByRole("status")).toHaveTextContent("Foto 2 van 3");
    vi.setSystemTime(1500);
    fireEvent.wheel(frame, { deltaX: -60, deltaY: 0 });
    expect(screen.getByRole("status")).toHaveTextContent("Foto 1 van 3");
    vi.setSystemTime(2000);
    fireEvent.wheel(frame, { deltaX: 5, deltaY: 100 });
    fireEvent.wheel(frame, { deltaX: 100, deltaY: 0, ctrlKey: true });
    expect(screen.getByRole("status")).toHaveTextContent("Foto 1 van 3");
  } finally { vi.useRealTimers(); }
});

test("multi-touch zoom gestures never change photos", () => {
  const { container } = render(<PhotoSlider photos={samples} />);
  const frame = container.querySelector(".photo-slider-frame")!;
  fireEvent.touchStart(frame, { touches: [{ clientX: 100, clientY: 100 }, { clientX: 200, clientY: 100 }] });
  fireEvent.touchEnd(frame, { changedTouches: [{ clientX: 10, clientY: 100 }], touches: [] });
  expect(screen.getByRole("status")).toHaveTextContent("Foto 1 van 3");
});
