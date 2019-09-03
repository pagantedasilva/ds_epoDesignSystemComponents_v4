import React from 'react';
import { mount } from 'enzyme';
import { EpoCheckboxGroup, EpoCheckbox } from '../src/EpoCheckbox';

import renderer from 'react-test-renderer';


describe('EpoCheckboxGroup Component', () => {

    it('should render a default checkbox and take a snapshot', () => {
        const component = renderer.create(<EpoCheckboxGroup required label="Preferred language of contact" error-message="Please choose a language.">
            <EpoCheckbox name="language" value="en">English</EpoCheckbox>
            <EpoCheckbox name="language" value="fr">Français</EpoCheckbox>
            <EpoCheckbox name="language" value="de">Deutsch</EpoCheckbox>
        </EpoCheckboxGroup>);
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });

})

