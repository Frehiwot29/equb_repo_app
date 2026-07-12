import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import NavBar from "./NavBar";

describe("NavBar Component", () => {

  test("renders all navigation links", () => {
    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>
    );

    expect(screen.getByText("ዕቁብ")).toBeInTheDocument();
    expect(screen.getByText("01 ዕቁብ አባላት")).toBeInTheDocument();
    expect(screen.getByText("Add አባላት")).toBeInTheDocument();
  });

  test("links have correct routes", () => {
    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>
    );

    const ekubLink = screen.getByText("ዕቁብ");
    const listLink = screen.getByText("01 ዕቁብ አባላት");
    const addLink = screen.getByText("Add አባላት");

    expect(ekubLink).toHaveAttribute("href", "/sideEkubMember");
    expect(listLink).toHaveAttribute("href", "/listEkubMember");
    expect(addLink).toHaveAttribute("href", "/addEkubMember");
  });

  test("renders navbar toggle button", () => {
    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>
    );

    const button = screen.getByRole("button");

    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute("aria-label", "Toggle navigation");
  });

});