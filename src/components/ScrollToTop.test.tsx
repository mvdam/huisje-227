import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Link, useNavigate } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";

function Controls() {
  const navigate = useNavigate();
  return <>
    <ScrollToTop />
    <Link to="/contact">Contact</Link>
    <button onClick={() => navigate(-1)}>Terug</button>
    <button onClick={() => navigate(1)}>Vooruit</button>
  </>;
}

test("every navigation instantly scrolls to the top, including history and repeated routes", () => {
  const scroll = vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  const previous = window.history.scrollRestoration;
  window.history.scrollRestoration = "auto";
  const { unmount } = render(<MemoryRouter><Controls /></MemoryRouter>);
  expect(window.history.scrollRestoration).toBe("manual");
  expect(scroll).toHaveBeenLastCalledWith({ top: 0, left: 0, behavior: "instant" });
  for (const name of ["Contact", "Contact", "Terug", "Vooruit"]) {
    scroll.mockClear();
    fireEvent.click(screen.getByRole(name === "Contact" ? "link" : "button", { name }));
    expect(scroll).toHaveBeenCalledTimes(1);
    expect(scroll).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "instant" });
  }
  unmount();
  expect(window.history.scrollRestoration).toBe("auto");
  window.history.scrollRestoration = previous;
  scroll.mockRestore();
});
