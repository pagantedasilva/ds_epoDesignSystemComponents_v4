import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { flattenTree, Label, LabelActions, LabelArrow, LabelContainer, TreeItem, TreeView } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Badge } from '../../Badge';
// import { Basic } from '../storybook/ThemeAndLayout.basic.docs.stories';
// import { Directories } from '../storybook/ThemeAndLayout.directory.docs.stories';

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

	const onSelect = jest.fn();
	const TreeViewWithThemeBasic = wrappedWithTheme(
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

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<TreeViewWithThemeBasic />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered in basic mode', () => {
		render(<TreeViewWithThemeBasic />);

		expect(screen.getByText('Vegetables')).toBeInTheDocument();
		expect(screen.getByText('Drinks')).toBeInTheDocument();
		expect(screen.getByText('Fruits')).toBeInTheDocument();
		expect(screen.getAllByText('100')[0]).toBeInTheDocument();
		expect(screen.getAllByText('Vegetables').length).toEqual(1);
	});
	
	test('is rendered with base icons', async () => {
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
		const { container } = render(<TreeViewFlatComponent />);
		expect(container.querySelector('.icon-keyboard_arrow_right')).toBeInTheDocument();
		fireEvent.click(screen.getByText('Fruits'));
		expect(container.querySelector('.icon-keyboard_arrow_down')).toBeInTheDocument();
	});

	test('expands the content when users clicks on tree item', async () => {
		const TreeViewWithTheme = wrappedWithTheme(<TreeViewWithThemeBasic />);
		render(<TreeViewWithTheme />);

		expect(screen.getByText('Vegetables').parentElement?.children[0].classList.contains('icon-keyboard_arrow_right')).toBeTruthy();
		expect(screen.queryByText('Beets')).not.toBeInTheDocument();
		expect(screen.queryByText('Carrots')).not.toBeInTheDocument();
		expect(screen.queryByText('Celery')).not.toBeInTheDocument();

		fireEvent.click(screen.getByText('Vegetables'));
		
		expect(screen.getByText('Vegetables').parentElement?.children[0].classList.contains('icon-keyboard_arrow_down')).toBeTruthy();
		expect(screen.getByText('Beets')).toBeInTheDocument();
		expect(screen.getByText('Carrots')).toBeInTheDocument();
		expect(screen.getByText('Celery')).toBeInTheDocument();
	});

	// disable button
	/* xtest('has the functionality of disabling the item tree', async () => {
		const TreeViewWithTheme = wrappedWithTheme(<Directories />);
		render(<TreeViewWithTheme />);

		fireEvent.click(screen.getByText('Fruits'));
		fireEvent.click(screen.getByText('Bananas'));

		expect(screen.getAllByText('Bananas').length).toEqual(2);
		fireEvent.click(screen.getAllByText('Disable')[2]);

		expect(screen.getByText('Enable')).toBeInTheDocument();
	}); */

});
