import React from 'react';
import { mount } from 'enzyme';
import { EpoDatePicker } from '../src/EpoDatePicker';

import renderer from 'react-test-renderer';


describe('EpoDatePicker Component', () => {

    it('should render a default DatePicker and take a snapshot', () => {
        const component = renderer.create(<EpoDatePicker label="Date" placeholder="Pick a EPO date"></EpoDatePicker>);
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });

})
