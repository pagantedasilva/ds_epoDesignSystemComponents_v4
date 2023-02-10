import React from 'react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { DragAndDrop, DragAndDropProps } from '..';

describe('DragAndDrop grid list', () => {
	const DragAndDropGrid = wrappedWithTheme(
		<DragAndDrop {
            ...args
        } />
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

    test('has no a11y errors', async () => {
		const { container } = render(<DragAndDropGrid />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

    //is rendered
    
    //to match snapshot
});
// should render grid list
// should render horizontal list
// should render vertical list
// should render multiple vertical list
//     fireEvent.drag(htmlEl);
//     fireEvent.dragEnd(htmlEl);
//     fireEvent.dragEnter(htmlEl);
//     fireEvent.dragExit(htmlEl);
//     fireEvent.dragLeave(htmlEl);
//     fireEvent.dragOver(htmlEl);