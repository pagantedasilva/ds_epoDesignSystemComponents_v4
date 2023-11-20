import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { BasicItem, List, SplitItem, SubListItem } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

const FIRST_CHILD = [
	{ label: 'You have to update the style' },
	{ label: '..and then the overrides props' },
	{ label: 'with a custom component' },
];

const items = [
	{ label: 'Nested item One', subList: FIRST_CHILD },
	{ label: 'Nested item Two' },
	{ label: 'Nested item Three' },
	{ label: 'Nested item Four' },
];

describe('List component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<List
			onItemSelect={(item: any) => {
				console.log(`${item.item.label} selected`);
			}}
			items={items}
			styleListContainer={{
				width: '300px',
			}}
		/>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered with base icons', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.icon-navigate_next')).toBeInTheDocument();
	});
});

describe('Item base component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<BasicItem
			id="individual-item-01"
			label="Individual item 01"
			icon={"mode_edit"}
			disabled
		/>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('#individual-item-01')).toBeInTheDocument();
	});

	test('is rendered with base icons', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.icon-mode_edit')).toBeInTheDocument();
	});
});

/* 
describe('Item subitem component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<SubListItem
			id="individual-item-03"
			label="Individual item 03"
			subListItemContent={"Hello"}
			subListItemPosition="rightTop"
			selected
			icon={"mode_edit"} />,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('#individual-item-03')).toBeInTheDocument();
	});

	test('is rendered with base icons', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.icon-mode_edit')).toBeInTheDocument();
	});
});

describe('Item split component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<SplitItem
			id="individual-item-02"
			label="Individual item 03"
			subItemContent={"Hello"}
			subItemPosition="rightTop"
			size="compact"
			icon={"mode_edit"} />,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('#individual-item-02')).toBeInTheDocument();
	});

	test('is rendered with base icons', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.icon-mode_edit')).toBeInTheDocument();
	});
}); */