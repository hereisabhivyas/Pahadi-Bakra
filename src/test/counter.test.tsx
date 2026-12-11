import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Counter } from "@/components/site/motion";

const animation = vi.hoisted(() => ({ animate: vi.fn(), reduced: false }));
vi.mock("framer-motion", async (importOriginal) => ({
  ...(await importOriginal<typeof import("framer-motion")>()),
  useInView: () => true,
  useReducedMotion: () => animation.reduced,
  animate: animation.animate,
}));

beforeEach(() => {
  animation.reduced = false;
  animation.animate.mockReset();
  animation.animate.mockImplementation((_from, target, options) => {
    options.onUpdate(target);
    return { stop: vi.fn() };
  });
});

describe("Initiative counters", () => {
  it("reaches 250+ without restarting on each animation update", () => {
    const { rerender } = render(<Counter value="250+" />);
    rerender(<Counter value="250+" />);
    expect(screen.getByLabelText("250+")).toHaveTextContent("250+");
    expect(animation.animate).toHaveBeenCalledTimes(1);
  });
  it("preserves compound counts rather than animating only the first number", () => {
    const { container } = render(<Counter value="5 + 2" />);
    expect(container.textContent).toBe("5 + 2");
    expect(animation.animate).not.toHaveBeenCalled();
  });
  it("shows the final number immediately with reduced motion", () => {
    animation.reduced = true;
    render(<Counter value="160+" />);
    expect(screen.getByLabelText("160+")).toHaveTextContent("160+");
    expect(animation.animate).not.toHaveBeenCalled();
  });
});
