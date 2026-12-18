import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { useMediaQuery } from "../../src/hooks/useMediaQuery";
import { afterEach, expect, test, vi } from "vitest";

type TestComponentProps = {
  breakpoint: "md";
  direction: "up";
};

// Test component that uses the hook
function TestComponent({ breakpoint, direction }: TestComponentProps) {
  const matches = useMediaQuery({ breakpoint, direction });
  return <div>{matches ? "Matches" : "Does not match"}</div>;
}

function mockMatchMedia(matches: boolean) {
  vi.stubGlobal("matchMedia", (query: string): MediaQueryList => ({
    matches,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => true,
  }));
}

afterEach(() => {
  vi.unstubAllGlobals();
});

test("useMediaQuery returns false when the media query does not match", () => {
  mockMatchMedia(false);
  render(<TestComponent breakpoint="md" direction="up" />);
  expect(screen.getByText("Does not match")).toBeInTheDocument();
});

test("useMediaQuery returns true when the media query matches", () => {
  mockMatchMedia(true);
  render(<TestComponent breakpoint="md" direction="up" />);
  expect(screen.getByText("Matches")).toBeInTheDocument();
});
