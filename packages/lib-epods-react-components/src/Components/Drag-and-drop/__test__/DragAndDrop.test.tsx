import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { afterEach } from 'mocha';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { DragAndDrop } from '..';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

describe('Drag-and-drop component', () => {
    afterEach(cleanup);
    expect.extend(toHaveNoViolations);
    const DragAndDropWithThemeDefault = wrappedWithTheme(<DragAndDrop />);

    xtest('has no a11y errors', async () => {
        const { container } = render(<DragAndDropWithThemeDefault />);
        const results = await axe(container);
        expect(results).toHaveNoViolations();
    });

    xtest('is rendered', () => {
        render(<DragAndDropWithThemeDefault />);
        //expect();
    });
});