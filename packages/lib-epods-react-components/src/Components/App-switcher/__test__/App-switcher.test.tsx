import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { MIcon } from '../../Icon';
import { Link } from '../../Link';
import { afterEach } from 'mocha';
import { AppSwitcher } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('App-Switcher component', () => {
    afterEach(cleanup);
    expect.extend(toHaveNoViolations);

    xtest('has no a11y errors', async () => {
        const { container } = render(<AppSwitcher />);
        const results = await axe(container);
        expect(results).toHaveNoViolations();
    });

    xtest('is rendered', () => {
        render(<AppSwitcher />);
        //expect();
    });
});