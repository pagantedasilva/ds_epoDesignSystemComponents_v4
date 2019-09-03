import React from 'react';
import { mount } from 'enzyme';
import { EpoUpload} from '../src/EpoUpload';

import renderer from 'react-test-renderer';


describe('EpoUpload Component', () => {

    it('should render a default upload and take a snapshot', () => {
        const component = renderer.create(<EpoUpload nodrop></EpoUpload>);
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });
    
})

