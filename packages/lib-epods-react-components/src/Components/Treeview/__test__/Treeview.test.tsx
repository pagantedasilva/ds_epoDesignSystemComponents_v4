import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { flattenTree, Label, LabelActions, LabelArrow, LabelContainer, TreeItem, TreeView, LabelCheckBox, LabelIcon } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Badge } from '../../Badge';
import { focusRingOutline } from 'src/Themes/base/focusRing';
import { keyboard } from '@testing-library/user-event/dist/keyboard';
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
		const { container } = render(<TreeViewWithThemeBasic />);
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

	test('should collapse branch when click on expanded tree item', async () => {
		const TreeViewWithTheme = wrappedWithTheme(<TreeViewWithThemeBasic />);
		render(<TreeViewWithTheme />);

		fireEvent.click(screen.getByText('Vegetables'));
		expect(screen.getByText('Vegetables').parentElement?.children[0].classList.contains('icon-keyboard_arrow_down')).toBeTruthy();
		expect(screen.getByText('Beets')).toBeInTheDocument();
		expect(screen.getByText('Carrots')).toBeInTheDocument();
		expect(screen.getByText('Celery')).toBeInTheDocument();

		fireEvent.click(screen.getByText('Vegetables'));
		expect(screen.getByText('Vegetables').parentElement?.children[0].classList.contains('icon-keyboard_arrow_right')).toBeTruthy();
		expect(screen.queryByText('Beets')).not.toBeInTheDocument();
		expect(screen.queryByText('Carrots')).not.toBeInTheDocument();
		expect(screen.queryByText('Celery')).not.toBeInTheDocument();
	});


	/* keyboard('[ArrowRight]'); class tree-node--focused
	keyboard('[ArrowLeft]');
	keyboard('[ArrowUp]');
	keyboard('[ArrowDown]');
	keyboard('{Tab}');
	keyboard('{Shift>}{Tab}{/Shift}') */
});

describe('Treeview with checkboxes', () => {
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
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	const TreeViewWithCheckboxes = wrappedWithTheme(
		<TreeView
			data-testid='treecheck'
			data={data}
			className="basic"
			aria-label="basic example tree"
			onSelect={onSelect}
			multiSelect togglableSelect propagateSelect propagateSelectUpwards
			nodeRenderer={({ element, getNodeProps, isExpanded, isBranch, isHalfSelected, isSelected }) => (
				<TreeItem {...getNodeProps()}>
					<LabelContainer showChevrons showCheckboxes>
						<LabelArrow isOpen={isExpanded} isBranch={isBranch} />
						<LabelCheckBox variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'} />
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

	test('should show half selected icon when not all child items are selected', () => {
		render(<TreeViewWithCheckboxes />);
		const fruitsTreeNode = screen.getByText('Fruits').parentElement;		
		fireEvent.click(fruitsTreeNode as HTMLElement);
		fireEvent.click(screen.getByText('Berries'));
		expect(screen.getByTestId('treecheck').getElementsByClassName('icon-remove')[0]).toBeInTheDocument();
	});

	test('should select all child items when parent item is selected', () => {
		render(<TreeViewWithCheckboxes />);
		const fruitsBranch = screen.getByText('Fruits').parentElement?.parentElement as HTMLElement;
		const fruitsBranchCheck = fruitsBranch.querySelector('i.icon-check') as HTMLElement;
		
		fireEvent.click(fruitsBranch);
		const fruitsList = fruitsBranch.nextElementSibling as HTMLElement;
		
		fireEvent.click(fruitsBranchCheck);
		
		// All deselected
		expect(fruitsBranch).toHaveAttribute('data-selected', 'false');
		expect(fruitsBranchCheck).toHaveStyle('color: transparent');
		expect(fruitsBranchCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bluegrey-200)');

		expect(fruitsList.querySelectorAll('[aria-selected="true"]').length).toBe(0);
		for (let leaf = 0; leaf < fruitsList.querySelectorAll('i.icon-check').length; leaf++) {
			const fruitCheck = fruitsList.querySelectorAll('i.icon-check')[leaf];
			expect(fruitCheck).toHaveStyle('color: transparent');
			expect(fruitCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bluegrey-200)');
		}
		
		fireEvent.click(fruitsBranchCheck);

		// All selected
		expect(fruitsBranch).toHaveAttribute('data-selected', 'true');
		expect(fruitsBranchCheck).toHaveStyle('color: var(--epods--color-text-inverted)');
		expect(fruitsBranchCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bg-primary)');

		expect(fruitsList.querySelectorAll('[aria-selected="true"]').length).toBe(5);
		for (let leaf = 0; leaf < fruitsList.querySelectorAll('i.icon-check').length; leaf++) {
			const fruitCheck = fruitsList.querySelectorAll('i.icon-check')[leaf];
			expect(fruitCheck).toHaveStyle('color: var(--epods--color-text-inverted)');
			expect(fruitCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bg-primary)');
		}	
	});

	test('should deselect all child items when parent item is deselected', () => {
		render(<TreeViewWithCheckboxes />);
		const fruitsBranch = screen.getByText('Fruits').parentElement?.parentElement as HTMLElement;
		const fruitsBranchCheck = fruitsBranch.querySelector('i.icon-check') as HTMLElement;
		
		fireEvent.click(fruitsBranch);
		const fruitsList = fruitsBranch.nextElementSibling as HTMLElement;

		// All selected
		expect(fruitsBranch).toHaveAttribute('data-selected', 'true');
		expect(fruitsBranchCheck).toHaveStyle('color: var(--epods--color-text-inverted)');
		expect(fruitsBranchCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bg-primary)');

		expect(fruitsList.querySelectorAll('[aria-selected="true"]').length).toBe(5);
		for (let leaf = 0; leaf < fruitsList.querySelectorAll('i.icon-check').length; leaf++) {
			const fruitCheck = fruitsList.querySelectorAll('i.icon-check')[leaf];
			expect(fruitCheck).toHaveStyle('color: var(--epods--color-text-inverted)');
			expect(fruitCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bg-primary)');
		}
		
		fireEvent.click(fruitsBranchCheck);
		
		// All deselected
		expect(fruitsBranch).toHaveAttribute('data-selected', 'false');
		expect(fruitsBranchCheck).toHaveStyle('color: transparent');
		expect(fruitsBranchCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bluegrey-200)');

		expect(fruitsList.querySelectorAll('[aria-selected="true"]').length).toBe(0);
		for (let leaf = 0; leaf < fruitsList.querySelectorAll('i.icon-check').length; leaf++) {
			const fruitCheck = fruitsList.querySelectorAll('i.icon-check')[leaf];
			expect(fruitCheck).toHaveStyle('color: transparent');
			expect(fruitCheck.parentElement).toHaveStyle('background-color: var(--epods--color-bluegrey-200)');
		}
	});

	xtest('should select all items when pressed "ctrl+a" after interacting with an item', () => {
		render(<TreeViewWithCheckboxes />);
		const fruitsBranch = screen.getByText('Fruits');
		const drinksBranch = screen.getByText('Drinks');
		const vegBranch = screen.getByText('Vegetables');

		console.log(fruitsBranch.parentElement?.parentElement?.outerHTML)
		// fireEvent.click(fruitsBranch);
		// const fruitsList = fruitsBranch.parentElement?.parentElement?.nextElementSibling as HTMLElement;
		// const fruitsSelected = fruitsList.querySelectorAll('[aria-selected="true"]').length;
		
		fireEvent.click(drinksBranch);
		// const drinkList = drinksBranch.nextElementSibling as HTMLElement;
		// const drinkSelected = drinkList.querySelectorAll('[aria-selected="true"]').length;
		
		// fireEvent.click(vegBranch);
		/* const vegList = vegBranch.nextElementSibling as HTMLElement;
		const vegSelected = vegList.querySelectorAll('[aria-selected="true"]').length; */
		
		fruitsBranch.focus();
		keyboard('{ControlLeft>}A{/ControlLeft}');
		
		console.log(fruitsBranch.parentElement?.parentElement?.outerHTML)
		expect(fruitsBranch.parentElement?.parentElement as HTMLElement).toHaveAttribute('data-selected', 'true');
		// expect(fruitsSelected).toBe(5);
		expect(drinksBranch.parentElement?.parentElement as HTMLElement).toHaveAttribute('data-selected', 'true');
		// expect(drinkSelected).toBe(4);
		expect(vegBranch.parentElement?.parentElement as HTMLElement).toHaveAttribute('data-selected', 'true');
		// expect(vegSelected).toBe(5);
	});
	
	xtest('should select next tree item when pressed "Shift + arrowDown" after interacting with an item', () => {
		render(<TreeViewWithCheckboxes />);
		const fruitsBranch = screen.getByText('Fruits').parentElement?.parentElement as HTMLElement;
		const drinksBranch = screen.getByText('Drinks').parentElement?.parentElement as HTMLElement;
		const vegBranch = screen.getByText('Vegetables').parentElement?.parentElement as HTMLElement;

		fireEvent.click(drinksBranch);
		keyboard('{Shift>}[ArrowUp]{/Shift}');
		expect(fruitsBranch).toHaveAttribute('data-selected', 'true');
		
		const drinkList = drinksBranch.nextElementSibling as HTMLElement;
		const drinkSelected = drinkList.querySelectorAll('[aria-selected="true"]').length;
		// expect(drinksBranch).toHaveAttribute('data-selected', 'false');
		console.log(drinksBranch.outerHTML);
		console.log('Selected drinks: '+drinkSelected);
		expect(vegBranch).toHaveAttribute('data-selected', 'false');
	});

	const TreeViewWithDisabledCheckboxes = wrappedWithTheme(
		<TreeView
			data-testid='treecheck'
			data={data}
			className="basic"
			aria-label="basic example tree"
			onSelect={onSelect}
			multiSelect togglableSelect propagateSelect propagateSelectUpwards
			defaultSelectedIds={[1, 3, 17, 18, 19, 20, 21]}
			defaultDisabledIds={[3, 7]}
			nodeRenderer={({ element, getNodeProps, isExpanded, isBranch, isHalfSelected, isSelected }) => (
				<TreeItem {...getNodeProps()}>
					<LabelContainer showChevrons showCheckboxes>
						<LabelArrow isOpen={isExpanded} isBranch={isBranch} />
						<LabelCheckBox variant={isHalfSelected ? 'some' : isSelected ? 'all' : 'none'} />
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
	xtest('should not be able to select disabled branch', () => {
		render(<TreeViewWithDisabledCheckboxes/>);
		const fruitsBranch = screen.getByText('Fruits').parentElement?.parentElement as HTMLElement;
		fireEvent.click(fruitsBranch);
		const fruitsList = fruitsBranch.nextElementSibling as HTMLElement;
		const fruitsSelected = fruitsList.querySelectorAll('[aria-selected="true"]').length;
		
		const drinksBranch = screen.getByText('Drinks').parentElement?.parentElement as HTMLElement;
		fireEvent.click(drinksBranch);
		const drinkList = drinksBranch.nextElementSibling as HTMLElement;
		const drinkSelected = drinkList.querySelectorAll('[aria-selected="true"]').length;

		const vegBranch = screen.getByText('Vegetables').parentElement?.parentElement as HTMLElement;
		fireEvent.click(vegBranch);
		const vegList = vegBranch.nextElementSibling as HTMLElement;
		const vegSelected = vegList.querySelectorAll('[aria-selected="true"]').length;
		
		// console.log(fruitsBranch.outerHTML);
		/* <div class=" tree-node--expanded tree-node__branch epo_ae epo_af epo_ag epo_ah epo_ai epo_aj epo_ak epo_al epo_am epo_an epo_ao epo_ap epo_aq epo_ar epo_as epo_at" data-selected="false" data-disabled="false" data-elementid="1" data-elementname="Fruits">
			<div data-epo="treeview-label-container" part="treeview-label-container" style="flex-grow: 1; display: flex; align-items: center; overflow: hidden; padding: 2px; margin: -2px;">
				<i aria-hidden="false" class="epo_au epo_av epo_aw epo_ax epo_ay epo_az epo_b0 epo_b1 epo_b2 epo_b3 epo_b4 epo_b5 epo-icons icon-keyboard_arrow_down" title="arrow_down"></i>
				<span data-epo="epo-checkbox" part="epo-checkbox" class="epo_ae epo_ay epo_ax epo_b6 epo_b7 epo_av epo_b8 epo_an">
					<i aria-hidden="false" class="undefined epo_aw epo_ax epo_ay epo_az epo_b0 epo_b1 epo_b2 epo_b3 epo_b9 epo_b5 epo-icons icon-check"></i>
				</span>
				<span data-epo="treeview-label-label" part="treeview-label-label" class="epo_ba epo_bb epo_bc epo_bd epo_am epo_be epo_bf undefined">Fruits</span>
				<div data-epo="treeview-label-actions" part="treeview-label-actions" style="display: flex;">100 
					<span data-epo="epo-badge-30x" class="epo_bg epo_b6 epo_bh epo_bi epo_bj epo_bk epo_bl epo_bm epo_bn epo_bo epo_bp epo_bq epo_br epo_am epo_bs epo_bt epo_af epo_bu epo_bv epo_bw epo_bx epo_by ml-s">1</span>
				</div>
			</div>
		</div> */
		console.log('No. selected fruits: '+fruitsSelected); // =4
		expect(fruitsBranch).toHaveAttribute('data-selected', 'true');

		// console.log(drinksBranch.outerHTML);
		/* <div class=" tree-node--expanded tree-node__branch epo_ae epo_af epo_ag epo_c3 epo_ai epo_aj epo_ak epo_al epo_am epo_an epo_ao epo_ap epo_aq epo_ar epo_as epo_at" disabled="" data-disabled="true" data-elementid="7" data-elementname="Drinks">
			<div data-epo="treeview-label-container" part="treeview-label-container" style="flex-grow: 1; display: flex; align-items: center; overflow: hidden; padding: 2px; margin: -2px;">
				<i aria-hidden="false" class="epo_au epo_av epo_aw epo_ax epo_ay epo_az epo_b0 epo_b1 epo_b2 epo_b3 epo_b4 epo_b5 epo-icons icon-keyboard_arrow_down" title="arrow_down"></i>
				<span data-epo="epo-checkbox" part="epo-checkbox" class="epo_ae epo_ay epo_ax epo_b6 epo_b7 epo_av epo_b8 epo_an">
					<i aria-hidden="false" class="undefined epo_aw epo_ax epo_ay epo_az epo_b0 epo_b1 epo_b2 epo_b3 epo_b9 epo_b5 epo-icons icon-check"></i>
				</span>
				<span data-epo="treeview-label-label" part="treeview-label-label" class="epo_ba epo_bb epo_bc epo_bd epo_am epo_be epo_bf undefined">Drinks</span>
				<div data-epo="treeview-label-actions" part="treeview-label-actions" style="display: flex;">100 
					<span data-epo="epo-badge-30x" class="epo_bg epo_b6 epo_bh epo_bi epo_bj epo_bk epo_bl epo_bm epo_bn epo_bo epo_bp epo_bq epo_br epo_am epo_bs epo_bt epo_af epo_bu epo_bv epo_bw epo_bx epo_by ml-s">1</span>
				</div>
			</div>
		</div> */
		console.log('No. selected drinks: '+drinkSelected); // =0
		// expect(drinksBranch).toHaveAttribute('data-disabled', 'true');
		
		// console.log(vegBranch.outerHTML);
		/* <div class=" tree-node--expanded tree-node--focused tree-node--last tree-node__branch epo_ae epo_af epo_ag epo_ah epo_ai epo_aj epo_ak epo_al epo_am epo_an epo_ao epo_ap epo_aq epo_ar epo_as epo_at" data-selected="false" data-disabled="false" data-elementid="16" data-elementname="Vegetables">
			<div data-epo="treeview-label-container" part="treeview-label-container" style="flex-grow: 1; display: flex; align-items: center; overflow: hidden; padding: 2px; margin: -2px;">
				<i aria-hidden="false" class="epo_au epo_av epo_aw epo_ax epo_ay epo_az epo_b0 epo_b1 epo_b2 epo_b3 epo_b4 epo_b5 epo-icons icon-keyboard_arrow_down" title="arrow_down"></i>
				<span data-epo="epo-checkbox" part="epo-checkbox" class="epo_ae epo_ay epo_ax epo_b6 epo_b7 epo_av epo_b8 epo_an">
					<i aria-hidden="false" class="undefined epo_aw epo_ax epo_ay epo_az epo_b0 epo_b1 epo_b2 epo_b3 epo_b9 epo_b5 epo-icons icon-check"></i>
				</span>
				<span data-epo="treeview-label-label" part="treeview-label-label" class="epo_ba epo_bb epo_bc epo_bd epo_am epo_be epo_bf undefined">Vegetables</span>
				<div data-epo="treeview-label-actions" part="treeview-label-actions" style="display: flex;">100
					<span data-epo="epo-badge-30x" class="epo_bg epo_b6 epo_bh epo_bi epo_bj epo_bk epo_bl epo_bm epo_bn epo_bo epo_bp epo_bq epo_br epo_am epo_bs epo_bt epo_af epo_bu epo_bv epo_bw epo_bx epo_by ml-s">1
					</span>
				</div>
			</div>
		</div> */
		console.log('No. selected veggies: '+vegSelected); // =0
		// expect(vegBranch).toHaveAttribute('data-selected', 'true');
	});

	// test('should not be able to deselect disabled branch', () => { second });
	// test('should not be able to select disabled leaf', () => { second });
	// test('should not be able to deselect disabled leaf', () => { second });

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
