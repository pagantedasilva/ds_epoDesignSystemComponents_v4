import React from 'react';
import { mount, shallow } from 'enzyme';


import { EpoContextMenu } from '../src/EpoContextMenu';
import renderer from 'react-test-renderer';


describe('EpoContextMenu Component', () => {

    it('should render a context-menu and take a snapshot', () => {
        const component = renderer.create(<EpoContextMenu id="ctx">
            <p>This paragraph has a context menu. Open with right mouse button.</p>
        </EpoContextMenu>);
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });

    
    it('should render a context-menu wih an array of items and take a snapshot', () => {
        const component = renderer.create(<EpoContextMenu items={
            [
                { text: 'Item 1' },
                { text: 'Item 2' },
                { text: 'Item 3' }
            ]
        }>
            <p>This paragraph has a context menu. Open with right mouse button.</p>
        </EpoContextMenu>);
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });

})