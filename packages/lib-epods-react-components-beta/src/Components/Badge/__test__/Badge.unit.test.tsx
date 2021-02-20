import * as React from "react";
import * as ReactDOM from "react-dom";
import { shallow, mount } from "enzyme";
 
import {Badge} from "../index";

 
test("renders without crashing", () => {
    // Render a component without crashing
    const div = document.createElement("div");
    ReactDOM.render(<Badge theme="green">5475</Badge>, div);
});
 