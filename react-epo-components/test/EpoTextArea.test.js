import React from 'react';
import { mount, shallow, render } from 'enzyme';

import renderer from 'react-test-renderer';

import { EpoTextArea } from '../src/EpoTextField';


describe('EpoTextArea Component', () => {

    it('should render a text area with label and placeholder and take a snapshot', () => {
        const component = renderer
            .create(<EpoTextArea label="Write a description" placeholder="Add detailed explanation"></EpoTextArea>)
            .toJSON();
        expect(component).toMatchSnapshot();
    });

});

describe('EpoTextArea Component', () => {

    it('should render a textarea with label', () => {
        const wrapper = mount(<EpoTextArea label="Insert coin"></EpoTextArea>);
        expect(wrapper.prop('label')).toEqual('Insert coin');
    });

    it('should render a disabled textarea', () => {
        const wrapper = mount(<EpoTextArea disabled></EpoTextArea>);
        const component = wrapper.instance()._element;
        expect(component.disabled).toEqual(true);
        wrapper.unmount();
    });

    it('should render a textarea with autoselect property', () => {
        const wrapper = mount(<EpoTextArea value="Name" autoselect></EpoTextArea>);
        const component = wrapper.instance()._element;
        expect(component.value).toEqual('Name');
        expect(component.autoselect).toEqual(true);
        expect(wrapper.prop('autoselect')).toEqual(true);
        wrapper.unmount();
    });

    it('should set placeholder as expected', () => {
        const wrapper = mount(<EpoTextArea></EpoTextArea>);

        expect(wrapper.props().placeholder).not.toBeDefined();
        wrapper.setProps({ placeholder: 'Enter text' });
        expect(wrapper.props().placeholder).toEqual('Enter text');
    });

    it('should trigger clear event', () => {
        const onClear = jest.fn();
        const wrapper = mount(
            <EpoTextArea label="test" onClear={onClear} />
        );
        wrapper.invoke('onClear')();
        expect(onClear).toBeCalled();
    });
});
