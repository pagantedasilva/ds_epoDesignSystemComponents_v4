import React from 'react';
import { mount } from 'enzyme';
import { EpoDropdown } from '../src/EpoDropdown';
import { EpoItem } from '../src/EpoItem';

const languages = [
    { label: '', textContent: 'Other' },
    { label: 'ES', textContent: 'Spanish' },
    { label: 'FI', textContent: 'Finnish' },
    { label: 'EN', textContent: 'English' }
];

describe('EpoDropdown Component', () => {

    beforeAll(() => {
    })

    it('should render a dropdown', () => {
        const wrapper2 = mount(<EpoDropdown value="English" label="Choose" items={languages} />);

        const component2 = wrapper2.instance()._element;
        const root = document.createElement('div');
        component2.renderer(root);
        expect(root).toMatchSnapshot();
    });

    it('should render a dropdown', () => {
        const wrapper2 = mount(
            <EpoDropdown value="English" label="Choose">
                <epo-list-box>
                    <epo-item label="">Other</epo-item>
                    <epo-item label="ES">Spanish</epo-item>
                    <epo-item label="FI">Finnish</epo-item>
                    <epo-item label="EN">English</epo-item>
                </epo-list-box>
            </EpoDropdown>
        );

        const component2 = wrapper2.instance()._element;
        const root = document.createElement('div');
        component2.renderer(root);
        expect(root).toMatchSnapshot();
    });

    it('should render a listbox container for items', () => {
        const wrapper = mount(<EpoDropdown><EpoItem>foo</EpoItem></EpoDropdown>);

        const component = wrapper.instance()._element;
        const root = document.createElement('div');
        component.renderer(root);
        expect(root.innerHTML).toBe('<epo-list-box><epo-item>foo</epo-item></epo-list-box>');
    });


    it('should render a listbox container for items in an array', () => {

        const wrapper2 = mount(<EpoDropdown value="English" label="Choose" items={languages} />);

        const component2 = wrapper2.instance()._element;
        const root = document.createElement('div');
        component2.renderer(root);
        const componentExpected = '<epo-list-box>' +
            '<epo-item label="">Other</epo-item>' +
            '<epo-item label="ES">Spanish</epo-item>' +
            '<epo-item label="FI">Finnish</epo-item>' +
            '<epo-item label="EN">English</epo-item>' +
            '</epo-list-box>';
        expect(root.innerHTML).toBe(componentExpected);
    });
})

