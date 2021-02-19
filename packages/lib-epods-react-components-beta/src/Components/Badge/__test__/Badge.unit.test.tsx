import * as React from "react";
import * as ReactDOM from "react-dom";
import { shallow, mount } from "enzyme";
 
import {Badge} from "../index";
import {View} from "../view";
//import Badge from "./../button";
 
/*test("renders the correct content", () => {
    // Render a React component to the DOM
    const root = document.createElement("div");
    ReactDOM.render(<Badge />, root);
 
    // Use DOM APIs (querySelector) to make assertions
    expect(root.querySelector("").textContent).toBe("");
});*/
 
test("renders without crashing", () => {
    // Render a component without crashing
    const div = document.createElement("div");
    ReactDOM.render(<Badge theme="green">5475</Badge>, div);
});
 
/*
describe('Button Component', () => {
    test('Button has text', () => {
        const button = shallow(
            <Button variant="filled" color="primary">
                My Button
            </Button>,
        );
 
        expect(button.text()).toEqual('My Button');
    });
 
    test('Button has no text', () => {
        const button = shallow(<Button variant="filled" color="primary"></Button>);
 
        expect(button.text()).toEqual('');
    });
 
    test('without props, default class gets applied', () => {
        const button = shallow(<Button />);
        expect(button.find('button[className*="filledPrimary"]')).toBeTruthy;
    });
 
    test('Show icon with text and without text', () => {
        const button = shallow(<Button iconName={'close'}>Text Button</Button>);
        expect(button.find('Icon')).toBeTruthy;
 
        const button2 = shallow(<Button iconName={'close'}></Button>);
        expect(button2.find('Icon')).toBeTruthy;
    });
});
*/
 
/*
describe('Button Test', () => {
    const mockClick = jest.fn();
    test('Default Props', () => {
        const button = mount(
            <Button
                title={imageMock.title}
                oldPrice={imageMock.oldPrice}
                price={imageMock.price}
                description={imageMock.description}
                selectedLabel={'added'}
                unselectedLabel={'add'}
            />,
        );
        expect(button.prop('showImage')).toBe(true);
    });
    test('Button without optional prop', () => {
        const button = shallow(
            <Button
                showImage={imageMock.showImage}
                title={imageMock.title}
                description={imageMock.description}
                selectedLabel={'added'}
                unselectedLabel={'add'}
            />,
        );
        expect(button.find('img').exists()).toBeFalsy();
    });
    test('Button click event', () => {
        const button = mount(
            <Button
                selectedLabel={'added'}
                unselectedLabel={'add'}
                title={imageMock.title}
                oldPrice={imageMock.oldPrice}
                price={imageMock.price}
                description={imageMock.description}
                onClickToggleButton={mockClick}
            />,
        );
        button.find('Button')
            .find('button')
            .simulate('click');
        expect(mockClick.mock.calls.length).toBe(1);
    });
});
*/