import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ContextFooter, ContextMenu, ContextMenuItem, TagSubMenu, useContextMenu } from '../';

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


describe('Item split component', () => {

    afterEach(cleanup);
    expect.extend(toHaveNoViolations);

    xtest('is rendered', async () => {

        /* await fireEvent.contextMenu(screen.getByText('Right-click to see the menu'));
        expect(container.querySelector('.contextmenu')).toBeInTheDocument(); */
    });

});
