import React from 'react';
import { mount, shallow } from 'enzyme';


import { EpoButton } from '../src/EpoButton';
import renderer from 'react-test-renderer';


describe('EpoButton Component', () => {

    it('should render a button and take a snapshot', () => {
        const component = renderer.create( <EpoButton>Click me!</EpoButton>);
        let tree = component.toJSON();
         expect(tree).toMatchSnapshot();
    });

    it('should render a primary and success theme button and take a snapshot', () => {
        const component = renderer.create( <EpoButton theme="primary success">Click me!</EpoButton>);
        let tree = component.toJSON();
         expect(tree).toMatchSnapshot();
    });

    it('should render a button with aria-label property and take a snapshot', () => {
        const component = renderer.create( <EpoButton  aria-label="Click the button">Click me!</EpoButton>);
        let tree = component.toJSON();
         expect(tree).toMatchSnapshot();
    });
})
    
describe('EpoButton Component', () => {

    it('should render a button with "Click me!" text', () => {
        const wrapper = shallow(<EpoButton>Click me!</EpoButton>);
        expect(wrapper.find('epo-button').text()).toEqual('Click me!')
    });

    it('should render html button', () => {
        const wrapper = shallow(<EpoButton>Click</EpoButton>);
        expect(wrapper.html()).toBe('<epo-button>Click</epo-button>');
    });

    it('should render a button with primary theme', () => {
        const wrapper = shallow(<EpoButton theme="primary">Click</EpoButton>);
        expect(wrapper.find('epo-button').prop('theme')).toEqual('primary')
    });

    it('should render a small button', () => {
        const wrapper = shallow(<EpoButton theme="small">Small Button</EpoButton>);
        expect(wrapper.find('epo-button').prop('theme')).toEqual('small')
    });
    
    it('should render a disabled button', () => {

        const wrapper = mount(<EpoButton disabled>Clicked</EpoButton>);
        const component = wrapper.instance()._element;
        expect(component.disabled).toEqual(true);
        wrapper.unmount();

    });

    it('should render a active button', () => {
        const wrapper = mount(<EpoButton active>Clicked</EpoButton>);
        expect(wrapper.prop('active')).toEqual(true);
        wrapper.unmount();

    });


    it('onClick', () => {
        const onClick = jest.fn();
        const wrapper = mount(
            <EpoButton label="test" onClick={onClick} />
        );
        // wrapper.props().onClick();
        wrapper.invoke('onClick')();
        expect(onClick).toBeCalled();
      });

    
})
