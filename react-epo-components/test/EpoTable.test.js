import React from 'react';
import { mount } from 'enzyme';
import { EpoTable, EpoTableFilterColumn, EpoTableSelectionColumn, EpoTableColumn, EpoTableSortColumn, EpoTableTreeColumn } from '../src/EpoTable';

import renderer from 'react-test-renderer';

const users = [{
    "name": {
        "first": "Laura",
        "last": "Arnaud",
    },
    "location": {
        "city": "Perpignan"
    },
    "visitCount": "23454",
    "email": "pepito@email.com"
}, {
    "name": {
        "first": "Juan",
        "last": "Lopez",
    },
    "location": {
        "city": "Madrid"
    },
    "visitCount": "584654"
}];

const getElement = (props) => {
    return mount(<EpoTableColumn {...props} />).instance()._element;
}


describe('EpoTable Component', () => {

    it('should render a default table and take a snapshot', () => {
        const component = renderer.create(<EpoTable id="EpoTable-2" items={users}>
            <EpoTableColumn path="name.first" header="First name"></EpoTableColumn>
            <EpoTableColumn path="name.last" header="Last name"></EpoTableColumn>
            <EpoTableColumn path="location.city"></EpoTableColumn>
            <EpoTableColumn path="visitCount" text-align="end" width="120px" flex-grow="0"></EpoTableColumn>
        </EpoTable>);
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });

    it('should render a table with selection column and take a snapshot', () => {
        const component = renderer.create(<EpoTable aria-label="Multi-Selection Example" theme="row-stripes" items={users}>
            <EpoTableSelectionColumn auto-select></EpoTableSelectionColumn>
            <EpoTableColumn path="name.first" header="First name"></EpoTableColumn>
            <EpoTableColumn path="name.last" header="Last name"></EpoTableColumn>
            <EpoTableColumn path="location.city"></EpoTableColumn>
        </EpoTable>);
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });

    it('should render a table with sort column and take a snapshot', () => {
        const component = renderer.create(<EpoTable
            items={users}
            columnReorderingAllowed
            multiSort>
            <EpoTableSelectionColumn auto-select></EpoTableSelectionColumn>
            <EpoTableSortColumn path="name.first"></EpoTableSortColumn>
            <EpoTableSortColumn path="name.last" width="200px" resizable></EpoTableSortColumn>
            <EpoTableFilterColumn path="visitCount" textAlign="end"></EpoTableFilterColumn>
        </EpoTable>);
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });

    it('should render a table with selection and take a snapshot', () => {
        const component = renderer.create(<EpoTable aria-label="Tree Data Grid Example" items={users}>
            <EpoTableTreeColumn path="name" header="Expense category" itemHasChildrenPath="hasChildren">
            </EpoTableTreeColumn>
            <EpoTableColumn path="uuid" header="Code" width="8em" flex-grow="0"></EpoTableColumn>
        </EpoTable>);
        let tree = component.toJSON();
        expect(tree).toMatchSnapshot();
    });


    test('should render the body cell content', () => {
        const column = getElement({ renderer: () => <div>foo</div> });
        const root = document.createElement('div');
        column.renderer(root);
        expect(root.textContent).toBe('foo');
    });
})

