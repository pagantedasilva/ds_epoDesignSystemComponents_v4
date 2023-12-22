import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ContextFooter, ContextMenu, ContextMenuItem, TagSubMenu, useContextMenu, LabelView } from '../';
import { PlaceholderComponent } from '../../../Utilities/utils/Storybook/Customs';

// QA create/review tests

/* import { ContextMenu, ContextMenuTrigger } from '../';
import { Info, NestedComponents, NestedDisabled } from '../storybook/Context.stories';

describe('Context-menu component', () => {
    const ContextWithThemeDefault = wrappedWithTheme(<Info data-testid="epo-contextmenu" />);

    afterEach(cleanup);
    expect.extend(toHaveNoViolations);

    xtest('has no a11y errors', async () => {
        const { container } = render(<ContextWithThemeDefault />);
        const results = await axe(container);
        expect(results).toHaveNoViolations();
    });

    xtest('is rendered', () => {
        render(<ContextWithThemeDefault />);
        expect(screen.getByRole('menu')).toMatchSnapshot();
    });

    xtest('in nested mode', () => {
        const ContextNestedWithTheme = wrappedWithTheme(
            <ContextMenu data-testid="epo-contextmenu-nested">
                <ContextMenuTrigger id="contextmenu-nested">
                    <div className="well">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
                        laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
                        voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat
                        non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </div>
                </ContextMenuTrigger>
            </ContextMenu>,
        );
        render(<ContextNestedWithTheme />);
        expect(screen.getByRole('menu')).toMatchSnapshot();
    });

    xtest('when the user adds nested component', () => {
        const ContextWithTheme = wrappedWithTheme(<NestedComponents data-testid="epo-contextmenu" />);
        render(<ContextWithTheme />);
        expect(screen.getByRole('menu')).toMatchSnapshot();
    });

    xtest('when the user have disabled items', () => {
        const ContextWithTheme = wrappedWithTheme(<NestedDisabled data-testid="epo-contextmenu-disabled" />);
        render(<ContextWithTheme />);
        const contextMenu = screen.queryAllByRole('menu');
        expect(contextMenu).toMatchSnapshot();
    });
});
 */


// describe('Item split component', () => {

//     afterEach(cleanup);
//     expect.extend(toHaveNoViolations);

//     xtest('is rendered', async () => {

//         /* await fireEvent.contextMenu(screen.getByText('Right-click to see the menu'));
//         expect(container.querySelector('.contextmenu')).toBeInTheDocument(); */
//     });

// });


describe('ContextMenu component', () => {
    const initialTags = [
        { name: 'Tag 1', color: 'tomato', },
        { name: 'Tag 2', color: 'brown', },
        { name: 'Tag 3', color: 'teal', },
        { name: 'Tag 4', color: 'violet', },
        { name: 'Tag 5', color: 'red', },
        { name: 'Tag 6', color: 'gray', },
        { name: 'Tag 7', color: 'cornflowerblue', },
        { name: 'Tag 8', color: 'orange', },
        { name: 'Tag 9', color: 'purple', },
        { name: 'Tag 10', color: 'cadetblue', },
    ];
    afterEach(cleanup);
    expect.extend(toHaveNoViolations);

    test('is rendered', () => {
        const ContextWithTheme = wrappedWithTheme(
            <ContextMenu closeOnClick anchorPoint={{ x: 0, y: 0 }} visible>
                <ContextMenuItem>
                    <PlaceholderComponent className="m-m w-auto" >test text</PlaceholderComponent>
                </ContextMenuItem>
            </ContextMenu>
        );
        const { container } = render(<ContextWithTheme />);
        expect(container).toBeInTheDocument();
    });

    test('renders context footer', () => {
        const { container } = render(<ContextFooter />);
        expect(container).toBeInTheDocument();
    });

    test('renders LabelView', () => {
        const LabelViewWithTheme = wrappedWithTheme(
            <LabelView tagColor={false} submenu />
        );
        const { container } = render(<LabelViewWithTheme />);
        expect(container).toBeInTheDocument();
    });

    test('renders TagSubMenu', () => {
        const TagSubMenuWithTheme = wrappedWithTheme(
            <TagSubMenu />
        );
        const { container } = render(< TagSubMenuWithTheme />);
        expect(container).toBeInTheDocument();
    });

    test('renders TagSubMenu  with isColorPickerVisible', () => {
        const TagSubMenuWithTheme = wrappedWithTheme(
            <TagSubMenu tags={initialTags} isColorPickerVisible />
        );
        const { container } = render(< TagSubMenuWithTheme />);
        expect(container).toBeInTheDocument();
    });

});
