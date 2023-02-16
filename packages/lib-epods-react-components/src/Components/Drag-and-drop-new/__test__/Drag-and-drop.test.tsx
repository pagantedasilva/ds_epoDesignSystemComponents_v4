import React from 'react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { DragAndDrop, DragAndDropProps } from '..';

describe('DragAndDrop grid list', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	const DnDGrid = (args: DragAndDropProps) => {
		return (
			<DragAndDrop data-testid="epo-dnd" dndTemplate="Grid" itemCount={6} columns={3} />
		);
	};

    test('has no a11y errors', async () => {
		const DragNDropGrid = wrappedWithTheme(<DnDGrid />);
		const { container } = render(<DragNDropGrid />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const DragNDropGrid = wrappedWithTheme(<DnDGrid />);
		const { getByTestId } = render(<DragNDropGrid />);
		expect(getByTestId('epo-dnd')).toMatchSnapshot();
	});
});


describe('DragAndDrop Vertical list', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);
	
	const DnDVertical = (args: DragAndDropProps) => {
		return (
			<DragAndDrop data-testid="epo-dnd" dndTemplate="Vertical" itemCount={10} />
		);
	};
	
    test('has no a11y errors', async () => {
		const DragAndDrop = wrappedWithTheme(<DnDVertical />);
		const { container } = render(<DragAndDrop />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const DragNDropVertical = wrappedWithTheme(<DnDVertical />);
		const { getByTestId } = render(<DragNDropVertical />);
		expect(getByTestId('epo-dnd')).toMatchSnapshot();
	});
});


describe('DragAndDrop Horizontal list', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);
    
	const DnDHorizontal = (args: DragAndDropProps) => {
		return (
			<DragAndDrop data-testid="epo-dnd" dndTemplate="Horizontal" itemCount={10} />
		);
	};

    test('has no a11y errors', async () => {
		const DragAndDrop = wrappedWithTheme(<DnDHorizontal />);
		const { container } = render(<DragAndDrop />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const DragNDropHorizontal = wrappedWithTheme(<DnDHorizontal />);
		const { getByTestId } = render(<DragNDropHorizontal />);
		expect(getByTestId('epo-dnd')).toMatchSnapshot();
	});
});


describe('DragAndDrop MultipleVertical list', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);
    	
	const DnDMultipleVertical = (args: DragAndDropProps) => {
		return (
			<DragAndDrop data-testid="epo-dnd" dndTemplate="MultipleVertical" itemCount={10} />
		);
	};

    test('has no a11y errors', async () => {
		const DragAndDrop = wrappedWithTheme(<DnDMultipleVertical />);
		const { container } = render(<DragAndDrop />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const DragNDropMultipleVertical = wrappedWithTheme(<DnDMultipleVertical />);
		const { getByTestId } = render(<DragNDropMultipleVertical />);
		expect(getByTestId('epo-dnd')).toMatchSnapshot();
	});

});

//     fireEvent.drag(htmlEl);
//     fireEvent.dragEnd(htmlEl);
//     fireEvent.dragEnter(htmlEl);
//     fireEvent.dragExit(htmlEl);
//     fireEvent.dragLeave(htmlEl);
//     fireEvent.dragOver(htmlEl);