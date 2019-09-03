import React from 'react';
import { mount, shallow } from 'enzyme';


import { EpoTextField } from '../src/EpoTextField';
import renderer from 'react-test-renderer';


describe('EpoTextField Component', () => {


    it('should render a text field with small theme and take a snapshot', () => {
        const component = renderer.create(<EpoTextField label="Text" theme="small"></EpoTextField>);
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });

    it('should render a disabled text field with value and take a snapshot', () => {
        const component = mount(<EpoTextField label="Disabled" value="Default value" disabled></EpoTextField>);
        expect(component).toMatchSnapshot();
    });

    it('should render a text field with autoselect property and take a snapshot', () => {
        const component = mount(<EpoTextField label="Autoselect" value="Text selected on focus" autoselect></EpoTextField>);
        expect(component).toMatchSnapshot();
    });
})

describe('EpoTextField Component', () => {

    it('should render a text Field with label', () => {
        const wrapper = mount(<EpoTextField label="Insert coin"></EpoTextField>);
        expect(wrapper.prop('label')).toEqual('Insert coin');
    });

    it('should render a disabled text field', () => {
        const wrapper = mount(<EpoTextField disabled></EpoTextField>);
        const component = wrapper.instance()._element;
        expect(component.disabled).toEqual(true);
        wrapper.unmount();
    });

    it('should render a text field with autoselect property', () => {
        const wrapper = mount(<EpoTextField value="Name" autoselect></EpoTextField>);
        const component = wrapper.instance()._element;
        expect(component.value).toEqual('Name');
        expect(component.autoselect).toEqual(true);
        expect(wrapper.prop('autoselect')).toEqual(true);
        wrapper.unmount();
    });
    it('should trigger clear event', () => {
        const onClear = jest.fn();
        const wrapper = mount(
            <EpoTextField label="test" onClear={onClear} />
        );
        wrapper.invoke('onClear')();
        expect(onClear).toBeCalled();
    });


});
