import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button, ButtonGroup, ButtonGroupDivider } from "@/lib";
import { renderWithProvider } from "./test-utils";

describe("ButtonGroup", () => {
  it("renders grouped buttons", () => {
    renderWithProvider(
      <ButtonGroup>
        <Button>Uno</Button>
        <Button>Dos</Button>
      </ButtonGroup>,
    );
    expect(screen.getByText("Uno")).toBeTruthy();
    expect(screen.getByText("Dos")).toBeTruthy();
  });

  it("exports the divider alias and preserves the static component", () => {
    expect(ButtonGroupDivider).toBe(ButtonGroup.Divider);

    renderWithProvider(
      <ButtonGroup>
        <Button>Uno</Button>
        <ButtonGroupDivider className="named-divider" id="named-divider" />
        <ButtonGroup.Divider className="static-divider" />
        <Button>Dos</Button>
      </ButtonGroup>,
    );

    expect(
      document.querySelector(".named-divider[aria-hidden='true']"),
    ).toBeTruthy();
    expect(document.getElementById("named-divider")).toBeTruthy();
    expect(
      document.querySelector(".static-divider[aria-hidden='true']"),
    ).toBeTruthy();
  });
});
