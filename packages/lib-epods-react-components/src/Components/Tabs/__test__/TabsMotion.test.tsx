import React from 'react';
import { fireEvent, getByText, render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Tabs } from '..';
import { Tab } from '../../Tab';
import { MIcon } from '../../Icon';

import { TYPE, SIZE } from '../types';

import { customTabOverrides } from '../overrides'
import { View } from '../view'
import { Body } from 'baseui/toast';
import { tabListStyles } from '../styles';

describe('Tabs-motion component', () => {
	const TabsWithThemeDefault = wrappedWithTheme(
		<Tabs data-testid="epo-tabs">
			<Tab title="First">Content 1</Tab>
			<Tab title="Second">Content 2</Tab>
			<Tab title="Third">Content 3</Tab>
		</Tabs>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<TabsWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { getByTestId } = render(<TabsWithThemeDefault />);
		expect(getByTestId('epo-tabs')).toMatchSnapshot();
	});

	xtest('while the user navigates through tabs and checks active tab', () => {
		const TabsWithTheme = wrappedWithTheme(
			<Tabs data-testid="epo-tabs-navigate">
				<Tab title="First">Content 1</Tab>
				<Tab title="Second">Content 2</Tab>
				<Tab title="Third">Content 3</Tab>
			</Tabs>,
		);

		const { getByTestId } = render(<TabsWithTheme />);
		const tabsTestId = getByTestId('epo-tabs-navigate');

		expect(getByText(tabsTestId, 'First')).toHaveAttribute('aria-selected', 'true');
		expect(getByText(tabsTestId, 'Second')).toHaveAttribute('aria-selected', 'false');
		expect(getByText(tabsTestId, 'Third')).toHaveAttribute('aria-selected', 'false');
		fireEvent.click(getByText(tabsTestId, 'Second'));
		expect(getByText(tabsTestId, 'First')).toHaveAttribute('aria-selected', 'false');
		expect(getByText(tabsTestId, 'Second')).toHaveAttribute('aria-selected', 'true');
		expect(getByText(tabsTestId, 'Third')).toHaveAttribute('aria-selected', 'false');
		fireEvent.click(getByText(tabsTestId, 'Third'));
		expect(getByText(tabsTestId, 'First')).toHaveAttribute('aria-selected', 'false');
		expect(getByText(tabsTestId, 'Second')).toHaveAttribute('aria-selected', 'false');
		expect(getByText(tabsTestId, 'Third')).toHaveAttribute('aria-selected', 'true');
	});

	test('is rendered with icons', () => {
		const TabsWithTheme = wrappedWithTheme(
			<Tabs data-testid="epo-tabs-icon">
				<Tab title="First" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
					Content 1
				</Tab>
				<Tab title="Second" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
					Content 2
				</Tab>
				<Tab title="Third" artwork={() => <MIcon icon="open_in_new" size="18px" />}>
					Content 3
				</Tab>
			</Tabs>,
		);
		const { getByTestId } = render(<TabsWithTheme />);
		expect(getByTestId('epo-tabs-icon')).toMatchSnapshot();
	});

	test('is rendered with base icons', () => {
		const TabsWithTheme = wrappedWithTheme(
			<Tabs data-testid="epo-tabs" arrows>
				<Tab title="First">Content 1</Tab>
				<Tab title="Second">Content 2</Tab>
				<Tab title="Third">Content 3</Tab>
			</Tabs>,
		);
		const { container } = render(<TabsWithTheme />);
		expect(container.querySelector('.icon-navigate_before')).toBeInTheDocument();
		expect(container.querySelector('.icon-navigate_next')).toBeInTheDocument();
	});
});


describe('Tabs-motion component', () => {
	const type = TYPE;
	const size = SIZE;

	test('type constant', () => {
		expect(type.select).toBe('select');
		expect(type.search).toBe('search');
	});

	test('size constant', () => {
		expect(size.default).toBe('default');
		expect(size.compact).toBe('compact');
		expect(size.large).toBe('large');
	});
});


describe('Custom tab overrides', () => {

	test('minimal configurations', () => {

		const custTab = customTabOverrides({
			value: '',
			title: undefined
		},
			undefined)

		console.log(custTab)
	});

	test('item.content defined', () => {

		const custTab = customTabOverrides({
			value: '',
			title: undefined,
			content: "example"
		},
			undefined)

		console.log(custTab)
	});

	test('item.content defined', () => {

		const custTab = customTabOverrides({
			value: '',
			title: undefined,
			content: "example"
		},
			undefined)

		console.log(custTab)
	});

	test('item.size defined', () => {

		const custTab = customTabOverrides({
			value: '',
			title: undefined,
			size: 'default'
		},
			'default')

		console.log(custTab)
	});

	test('call style and component', () => {

		const custTab = customTabOverrides({
			value: '',
			title: undefined,
			size: 'default'
		},
			'default')

		console.log(custTab)

		console.log(custTab.Tab.style())
		expect(custTab.TabPanel.component?.()).toBeNull();
	});
});


describe('View file', () => {

	test('props with undefined values', () => {

		//const props = {
		//	orientation: undefined,
		//	fill: undefined,
		//	initTab: undefined,
		//	activateOnFocus: undefined,
		//	size: undefined,
		//}
		//const view = View(props)
		//console.log(view)

		const TabsWithTheme = wrappedWithTheme(
			<View orientation={undefined} fill={undefined} initTab={undefined} activateOnFocus={undefined} size={undefined}>Content 1</View>
		);
		const { container } = render(<TabsWithTheme />);
	});

	test('props with different values than default', () => {

		//const props = {
		//	orientation: 'vertical',
		//	fill: 'orange',
		//	initTab: 1,
		//	activateOnFocus: true,
		//	size: "compact",
		//}
		//const view = View(props)
		//
		//console.log(view)

		const TabsWithTheme = wrappedWithTheme(
			<View orientation='vertical' fill='orange' initTab={1} activateOnFocus={true} size="compact">Content 1</View>
		);
		const { container } = render(<TabsWithTheme />);
	});

	test('props with items', () => {

		const items = [
			{
				content: "",
				value: "",
				title: "",
				allowed: true,
				size: "compact",
				icon: undefined
			}
		]

		const TabsWithTheme = wrappedWithTheme(
			<View items={items}>Content 1</View>
		);
		const { container } = render(<TabsWithTheme />);
	});

	test('props with items with icon defined', () => {

		const items = [
			{
				content: "",
				value: "",
				title: "",
				allowed: true,
				size: "compact",
				icon: "create"
			}
		]

		const TabsWithTheme = wrappedWithTheme(
			<View items={items}>Content 1</View>
		);
		const { container } = render(<TabsWithTheme />);
	});


	test('mouse enter, mouse out and click on items', () => {

		const items = [
			{
				content: "test",
				value: "1",
				title: "test 1",
				allowed: true,
				size: "compact",
				icon: "create"
			},
			{
				content: "test2",
				value: "2",
				title: "test 2",
				allowed: true,
				size: "compact",
				icon: "create"
			}
		]


		const TabsWithTheme = wrappedWithTheme(
			<View arrows={true} items={items}>Content 1</View>
		);
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonRight) {
			fireEvent.mouseEnter(buttonRight)
			fireEvent.mouseLeave(buttonRight)
			fireEvent.click(buttonRight)
		}

		if (buttonLeft) {
			fireEvent.mouseEnter(buttonLeft)
			fireEvent.mouseLeave(buttonLeft)
			fireEvent.click(buttonLeft)
		}


	});



	test('props with items with reverse defined as true', () => {

		const items = [
			{
				content: "",
				value: "",
				title: "",
				allowed: true,
				size: "compact",
				icon: "create"
			}
		]

		const TabsWithTheme = wrappedWithTheme(
			<View arrows={true} items={items} reverse={true}>Content 1</View>
		);
		const { container } = render(<TabsWithTheme />);
	});

	test('props with items with reverse defined as false', () => {

		const items = [
			{
				content: "",
				value: "",
				title: "",
				allowed: true,
				size: "compact",
				icon: "create"
			}
		]

		const TabsWithTheme = wrappedWithTheme(
			<View arrows={true} items={items} reverse={false}>Content 1</View>
		);
		const { container } = render(<TabsWithTheme />);
	});


	test('props with items with reverse undefined', () => {

		const items = [
			{
				content: "",
				value: "",
				title: "",
				allowed: true,
				size: "compact",
				icon: "create"
			}
		]

		const TabsWithTheme = wrappedWithTheme(
			<View arrows={true} items={items} reverse={undefined}>Content 1</View>
		);
		const { container } = render(<TabsWithTheme />);
	});

});

describe('View file - mouse events on arrows', () => {

	const items = [
		{
			content: "test",
			value: "0",
			title: "test 1",
			allowed: true,
			size: "compact",
			icon: "create"
		},
		{
			content: "test2",
			value: "1",
			title: "test 2",
			allowed: true,
			size: "compact",
			icon: "create"
		}
	]


	const TabsWithTheme = wrappedWithTheme(
		<View arrows={true} items={items}>Content 1</View>
	);

	xtest('mouse enter, mouse out and click on items', () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonRight) {
			fireEvent.mouseEnter(buttonRight)
			fireEvent.mouseLeave(buttonRight)
			fireEvent.click(buttonRight)
		}

		if (buttonLeft) {
			fireEvent.mouseEnter(buttonLeft)
			fireEvent.mouseLeave(buttonLeft)
			fireEvent.click(buttonLeft)
		}

	});

	test('click on right arrow', () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonRight) {
			fireEvent.click(buttonRight)
		}

	});


	test('mouseEnter on right arrow', () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonRight) {
			fireEvent.mouseEnter(buttonRight)
		}

	});

	test('mouseLeave on right arrow', () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonRight) {
			fireEvent.mouseLeave(buttonRight)
		}

	});


	test('click on left arrow', () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonLeft) {
			fireEvent.click(buttonLeft)
		}

	});

	test('mouseEnter on left arrow', () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonLeft) {
			fireEvent.mouseEnter(buttonLeft)
		}

	});

	test('mouseLeave on right arrow', () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonLeft) {
			fireEvent.mouseLeave(buttonLeft)
		}

	});


	test('click on left arrow until max', () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonLeft) {
			fireEvent.click(buttonLeft)
		}

	});

	test('click on left arrow until max after clicking right', () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonLeft && buttonRight) {
			fireEvent.click(buttonRight)
			fireEvent.click(buttonLeft)
		}

	});

	test('click on right arrow until max', async () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonRight) {
			fireEvent.click(buttonRight)
			expect(container.querySelector('button[data-baseweb="tab"]:nth-child(2)[aria-selected="true"]')).toBeInTheDocument();
			fireEvent.click(buttonRight)
			fireEvent.click(buttonRight)
		}

	});

});


describe('View file - mouse events on arrows', () => {


	const TabsWithTheme = wrappedWithTheme(
		<View arrows={true}>
			<h1>item 1</h1>
			<h1>item 2</h1>
		</View>
	);


	test('click on left arrow until max', () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonLeft) {
			fireEvent.click(buttonLeft)
		}

	});

	test('click on left arrow until max after clicking right', () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonLeft && buttonRight) {
			fireEvent.click(buttonRight)
			fireEvent.click(buttonLeft)
		}

	});

	test('click on right arrow until max', () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonRight) {
			fireEvent.click(buttonRight)
			expect(container.querySelector('button[data-baseweb="tab"]:nth-child(2)[aria-selected="true"]')).toBeInTheDocument();
			fireEvent.click(buttonRight)
			fireEvent.click(buttonRight)
		}

	});

});



describe('View file - mouse events on arrows - 1 item only ', () => {


	const items = [
		{
			content: "test",
			value: "0",
			title: "test 1",
			allowed: true,
			size: "compact",
			icon: "create"
		}
	]


	const TabsWithTheme = wrappedWithTheme(
		<View arrows={true} items={items}>Content 1</View>
	);


	test('click on right arrow until max', () => {
		const { container } = render(<TabsWithTheme />);

		const buttonLeft = container.querySelector("button[aria-label='Scroll left']");
		const buttonRight = container.querySelector("button[aria-label='Scroll right']");

		expect(buttonLeft).toBeInTheDocument();
		expect(buttonRight).toBeInTheDocument();

		if (buttonRight) {
			fireEvent.click(buttonRight)
		}

	});

});


describe('View file - with overrides ', () => {


	const items = [
		{
			content: "test",
			value: "0",
			title: "test 1",
			allowed: true,
			size: "compact",
			icon: "create"
		}
	]


	const TabsWithTheme = wrappedWithTheme(
		<View arrows={true} items={items} overrides={{
			TabHighlight: {
				style: {
					':after': {
						boxShadow: 'var(--epods--color-signal-success-icon) 0px 0px 6px -1px',
						backgroundColor: 'var(--epods--color-signal-success-border)',
						width: '10px',
						minWidth: 'none',
						maxHeight: 'none',
						height: '10px',
						borderRadius: '50%',
					},
				},
			},
			TabList: {
				style: {
					backgroundColor: 'var(--epods--color-signal-success-bg)',
				},
			},
		}}>Content 1</View>
	);


	test('click on right arrow until max', () => {
		const { container } = render(<TabsWithTheme />);

	});

});

