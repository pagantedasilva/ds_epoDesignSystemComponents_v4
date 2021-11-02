import React from 'react';
import { render, fireEvent, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Breadcrumbs, IItems, TestBreadcrumbs } from '../';
import { Link } from '../../Link';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Breadcrumbs component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<TestBreadcrumbs />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const BreadcrumbsWithTheme = wrappedWithTheme(
			<Breadcrumbs data-testid="epo-breadcrumbs">
				<Link href="#parent">Home</Link>
				<Link href="#parent">Services</Link>
				<Link href="#parent">Platforms</Link>
				<Link href="#parent">Technologies</Link>
				<Link href="#parent">Prices</Link>
				<span>Current</span>
			</Breadcrumbs>,
		);

		render(<BreadcrumbsWithTheme />);
		expect(screen.getByTestId('epo-breadcrumbs')).toHaveAttribute('aria-label', 'Breadcrumbs navigation');
		expect(screen.getByText('Home')).toBeInTheDocument();
		expect(screen.getByText('Services')).toBeInTheDocument();
		expect(screen.getByText('Platforms')).toBeInTheDocument();
		expect(screen.getByText('Technologies')).toBeInTheDocument();
		expect(screen.getByText('Prices')).toBeInTheDocument();
	});

	test('is rendered with icons', () => {
		const BreadcrumbsWithTheme = wrappedWithTheme(
			<Breadcrumbs data-testid="epo-breadcrumbs">
				<Link href="#parent" iconBefore="home" data-testid="epo-link" className="icon-small text-brand-light" />
				<Link href="#parent">Link 1</Link>
				<Link href="#parent">Link 2</Link>
				<span>current</span>
			</Breadcrumbs>,
		);

		render(<BreadcrumbsWithTheme />);
		expect(screen.getByTestId('epo-link').children[0].classList.contains('icon-home')).toBeTruthy();
		expect(screen.getByText('Link 1')).toBeInTheDocument();
		expect(screen.getByText('Link 2')).toBeInTheDocument();
		expect(screen.getByText('current')).toBeInTheDocument();
	});

	test('is collapsed', async () => {
		const values: IItems[] = [
			{ home: true, href: '#parent' },
			{ label: 'Link 1', href: '#parent' },
			{ label: 'Link 2', href: '#parent' },
			{ icon: 'search', label: 'Link 3', href: '#parent' },
			{ label: 'Link 4', href: '#parent' },
			{ label: 'Link 5', href: '#parent' },
			{ label: 'Link 6', href: '#parent' },
		];

		const BreadcrumbsWithTheme = wrappedWithTheme(<Breadcrumbs items={values} collapse={true} />);
		render(<BreadcrumbsWithTheme />);
		await fireEvent.click(screen.getByRole('button'));

		expect(screen.getByText('Link 1')).toBeInTheDocument();
		expect(screen.getByText('Link 3')).toBeInTheDocument();
	});

	test('it rendered from children and is collapsed', async () => {
		const BreadcrumbsWithTheme = wrappedWithTheme(
			<Breadcrumbs data-testid="epo-breadcrumbs" collapse>
				<Link href="#parent">Home</Link>
				<Link href="#parent">Services</Link>
				<Link href="#parent">Platforms</Link>
				<Link href="#parent">Technologies</Link>
				<Link href="#parent">Prices</Link>
				<Link href="#parent">Other</Link>
				<span>Current</span>
			</Breadcrumbs>,
		);
		render(<BreadcrumbsWithTheme />);
		await fireEvent.click(screen.getByRole('button'));

		expect(screen.getByText('Platforms')).toBeInTheDocument();
		expect(screen.getByText('Technologies')).toBeInTheDocument();
	});
});
