import Home from ".";
import { render } from "../../tests-utils";

describe("Testando página home", () => {
  test("testando", () => {
    render(<Home />);
    expect(true).toBeTruthy();
  });
});
