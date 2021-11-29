import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { flattenTree, Label, LabelActions, LabelArrow, LabelContainer, TreeItem, TreeView, TestTreeview } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Badge } from '../../Badge';
import { BasicTreeview, DirectoryTreeView } from '../storybook/Treeview.stories';

describe('Treeview component', () => {
	const folder = {
		name: '',
		children: [
			{
				name: 'Fruits',
				extra: 'extra',
				children: [
					{ name: 'Avocados', id: 'Avocados' },
					{ name: 'Bananas' },
					{ name: 'Berries' },
					{ name: 'Oranges' },
					{ name: 'Pears' },
				],
			},
			{
				name: 'Drinks',
				children: [
					{ name: 'Apple Juice' },
					{ name: 'Chocolate' },
					{ name: 'Coffee' },
					{
						name: 'Tea',
						children: [
							{ name: 'Black Tea' },
							{ name: 'Green Tea' },
							{ name: 'Red Tea' },
							{ name: 'Matcha' },
						],
					},
				],
			},
			{
				name: 'Vegetables',
				children: [
					{ name: 'Beets' },
					{ name: 'Carrots' },
					{ name: 'Celery' },
					{ name: 'Lettuce' },
					{ name: 'Onions' },
				],
			},
		],
	};

	const singleFolder = {
		name: '',
		children: [
			{
				name: 'Fruits',
				extra: 'extra',
				children: [
					{ name: 'Avocados', id: 'Avocados' },
					{ name: 'Bananas' },
					{ name: 'Berries' },
					{ name: 'Oranges' },
					{ name: 'Pears' },
				],
			},
		],
	};
	const data = flattenTree(folder);
	const dataFlat = flattenTree(singleFolder);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<TestTreeview />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered in basic mode', () => {
		const onSelect = jest.fn();

		const TreeViewComponent = wrappedWithTheme(
			<TreeView
				data={data}
				className="basic"
				aria-label="basic example tree"
				onSelect={onSelect}
				nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
					<TreeItem {...getNodeProps()}>
						<LabelContainer>
							<LabelArrow isOpen={isExpanded} isBranch={isBranch} />
							<Label>{element.name}</Label>
							<LabelActions>
								100{' '}
								<Badge className="ml-s" theme="green">
									1
								</Badge>
							</LabelActions>
						</LabelContainer>
					</TreeItem>
				)}
			/>,
		);
		render(<TreeViewComponent />);

		expect(screen.getByText('Vegetables')).toBeInTheDocument();
		expect(screen.getByText('Drinks')).toBeInTheDocument();
		expect(screen.getByText('Fruits')).toBeInTheDocument();
		expect(screen.getAllByText('100')[0]).toBeInTheDocument();
		expect(screen.getAllByText('Vegetables').length).toEqual(1);
	});

	test('expands the content when users clicks on tree item', async () => {
		const TreeViewComponent = wrappedWithTheme(<BasicTreeview />);
		render(<TreeViewComponent />);

		await fireEvent.click(screen.getByText('Vegetables'));
		expect(screen.getAllByText('Vegetables').length).toEqual(2);
	});

	test('has the functionality of disabling the item tree', async () => {
		const TreeViewComponent = wrappedWithTheme(<DirectoryTreeView />);
		render(<TreeViewComponent />);

		await fireEvent.click(screen.getByText('Fruits'));
		await fireEvent.click(screen.getByText('Bananas'));

		expect(screen.getAllByText('Bananas').length).toEqual(2);
		await fireEvent.click(screen.getAllByText('Disable')[2]);

		expect(screen.getByText('Enable')).toBeInTheDocument();
	});

	test('expands the content when users clicks on tree item', async () => {
		const TreeViewComponent = wrappedWithTheme(<BasicTreeview />);
		render(<TreeViewComponent />);

		await fireEvent.click(screen.getByText('Vegetables'));
		expect(screen.getAllByText('Vegetables').length).toEqual(2);
	});

	xtest('is rendered with base icons', async () => {
		const onSelect = jest.fn();

		const TreeViewFlatComponent = wrappedWithTheme(
			<TreeView
				data={dataFlat}
				className="basic"
				aria-label="basic example tree"
				onSelect={onSelect}
				nodeRenderer={({ element, getNodeProps, isExpanded, isBranch }) => (
					<TreeItem {...getNodeProps()}>
						<LabelContainer>
							<LabelArrow isOpen={isExpanded} isBranch={isBranch} />
							<Label>{element.name}</Label>
							<LabelActions>
								100{' '}
								<Badge className="ml-s" theme="green">
									1
								</Badge>
							</LabelActions>
						</LabelContainer>
					</TreeItem>
				)}
			/>,
		);
		render(<TreeViewFlatComponent />);

		expect(screen.getByText('keyboard_arrow_right')).toBeInTheDocument();
		await fireEvent.click(screen.getByText('Fruits'));
		expect(screen.getByText('keyboard_arrow_down')).toBeInTheDocument();
	});
});
