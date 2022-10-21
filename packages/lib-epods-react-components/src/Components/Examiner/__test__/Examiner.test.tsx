import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { afterEach } from 'mocha';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Examiner, ExaminerProps } from '..';
import { Button } from '../../Button';

describe('Examiner component', () => {
    afterEach(cleanup);
    expect.extend(toHaveNoViolations);
    const ExaminerWithThemeDefault = wrappedWithTheme(<Examiner />);

    xtest('has no a11y errors', async () => {
        const { container } = render(<ExaminerWithThemeDefault />);
        const results = await axe(container);
        expect(results).toHaveNoViolations();
    });

    xtest('is rendered', () => {
        render(<ExaminerWithThemeDefault />);
        //expect();
    });
});