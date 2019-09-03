import React from 'react';
import { mount, shallow } from 'enzyme';


import { EpoTabs, EpoTab } from '../src/EpoTabs';
import renderer from 'react-test-renderer';


describe('EpoTabs Component', () => {

    it('should render a tabs and take a snapshot', () => {
        const component = renderer.create(<EpoTabs>
            <EpoTab>Tab one</EpoTab>
            <EpoTab>Tab two</EpoTab>
            <EpoTab>Tab three</EpoTab>
        </EpoTabs>);
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });


    it('should render a tab disabled and take a snapshot', () => {
        const component = renderer.create(<EpoTabs selected="3">
            <EpoTab>Tab one</EpoTab>
            <EpoTab>Tab two</EpoTab>
            <EpoTab disabled>Disabled tab</EpoTab>
            <EpoTab>Tab four</EpoTab>
            <EpoTab>Tab five</EpoTab>
        </EpoTabs>);
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });


})