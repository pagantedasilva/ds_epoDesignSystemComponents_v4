import React from 'react';
import { mount, shallow } from 'enzyme';


import { EpoRadioButton, EpoRadioGroup } from '../src/EpoRadioButton';
import renderer from 'react-test-renderer';


describe('EpoRadioButton Component', () => {

    it('should render a base radioButton and take a snapshot', () => {
        const component = renderer.create(
                <EpoRadioButton value="en">English</EpoRadioButton>
        );
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });

    it('should render a radioButtonGroup and take a snapshot', () => {
        const handleSelected = jest.fn();

        const component = renderer.create(
            <EpoRadioGroup label="Complexity Level" required error-message="Please select an option" onValueChanged={handleSelected}>
                <EpoRadioButton name="complexity-one" value="1">1</EpoRadioButton>
                <EpoRadioButton name="complexity-two" value="2">2</EpoRadioButton>
                <EpoRadioButton name="complexity-three" value="3">3</EpoRadioButton>
                <EpoRadioButton name="complexity-four" value="4">4</EpoRadioButton>
            </EpoRadioGroup>
        );
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });

})

describe('EpoRadioGroup Component', () => {
    const handleSelected = jest.fn();

    const wrapper = mount(<EpoRadioGroup label="Complexity Level" required error-message="Please select an option" onValueChanged={handleSelected}>
        <EpoRadioButton name="complexity-one" value="1">1</EpoRadioButton>
        <EpoRadioButton name="complexity-two" value="2">2</EpoRadioButton>
        <EpoRadioButton name="complexity-three" value="3">3</EpoRadioButton>
        <EpoRadioButton name="complexity-four" value="4">4</EpoRadioButton>
    </EpoRadioGroup>);

    it('should trigger onValueChange event', () => {

        wrapper.invoke('onValueChanged')();
        expect(handleSelected).toBeCalled();
    });

    it('should set disabled as expected', () => {
        expect(wrapper.props().disabled).not.toBeDefined();
        wrapper.setProps({ disabled: true });
        expect(wrapper.props().disabled).toEqual(true);
    });

})

describe('EpoRadioButton Component', () => {
    const handleSelected = jest.fn();

    const wrapper = mount(<EpoRadioGroup label="Complexity Level" required error-message="Please select an option" onValueChanged={handleSelected}>
        <EpoRadioButton name="complexity-one" value="1">1</EpoRadioButton>
        <EpoRadioButton name="complexity-two" value="2">2</EpoRadioButton>
        <EpoRadioButton name="complexity-three" value="3" checked>3</EpoRadioButton>
    </EpoRadioGroup>);

    const wrapperRadioButton = (_) => wrapper.find(EpoRadioButton);

    it('renders expected number of children', () => {
        expect(wrapperRadioButton().length).toEqual(3);
    });

    it('should set checked property based on defaultSelected prop', () => {
        expect(
            wrapperRadioButton()
                .last()
                .props().checked
        ).toEqual(true);
    });

    it('should set expected props on children', () => {
        const firstChild = wrapperRadioButton().first();
        expect(firstChild.props().name).toEqual('complexity-one');
        expect(firstChild.props().value).toEqual('1');
    });

});
