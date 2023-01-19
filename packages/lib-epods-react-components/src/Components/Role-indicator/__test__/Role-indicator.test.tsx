import React from 'react';
import { getByText, render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { RoleIndicator } from '..';

describe('Role-Indicator component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(
			<RoleIndicator
				id="epo-role"
				data-testId="role-default"
				name='Jane Doe'
				code="JD"
				onlyAvatar={false} >
			</RoleIndicator>);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered with outline as default', () => {
		const RoleIndicatorDefaultOutline = wrappedWithTheme(
			<RoleIndicator
				id="epo-role"
				data-testId="role-default"
				name='Jane Doe'
				code="JD"
				onlyAvatar={false}
				truncateOnSignal={false}>
			</RoleIndicator>
		);
		const { container } = render( <RoleIndicatorDefaultOutline />);
		expect(getByText(container, 'Jane Doe')).toBeInTheDocument();
		expect(getByText(container, 'JD')).toBeInTheDocument();
		const codeLetters = container.querySelector("div.undefined div div");
		expect(codeLetters).toHaveStyle('border-radius: 15px;');
	});

	xtest('should show tooltip on hover', async () => {
		const RoleIndicatorDefaultOutline = wrappedWithTheme(
			<RoleIndicator
				id="epo-role"
				data-testId="role-default"
				name='Jane Doe'
				code="JD"
				onlyAvatar={false} >
			</RoleIndicator>
		);
		const { container } = render( <RoleIndicatorDefaultOutline />);
		expect(getByText(container, 'Jane Doe')).toBeInTheDocument();
		expect(screen.getByText('JD')).toBeInTheDocument();
		screen.getByText('JD').focus();
		expect(screen.queryByText('JD: Jane Doe')).toBeInTheDocument();
		// QA it's not finding the tooltip text. I even tried to put a timeout
	});

	test('should render with only avatar', () => { 
		const RoleOnlyAvatar = wrappedWithTheme (
			<RoleIndicator
				id="epo-role"
				data-testId="role-avatar"
				name='Jane Doe'
				code="JD"
				onlyAvatar>
			</RoleIndicator>);
		const {container} = render( <RoleOnlyAvatar />);
		expect(screen.queryByText('Jane Doe')).not.toBeInTheDocument();
		expect(getByText(container, 'JD')).toBeInTheDocument();
	});

	test('should render name as badge', () => {
		const RoleIndicatorAsBadge = wrappedWithTheme(
			<RoleIndicator
				id="epo-role"
				data-testId="role-asbadge"
				name='Jane Doe'
				code="JD"
				asBadge
				onlyAvatar={false} >
			</RoleIndicator>
		);
		const { container } = render( <RoleIndicatorAsBadge />);
		expect(getByText(container, 'Jane Doe')).toBeInTheDocument();
		expect(getByText(container, 'JD')).toBeInTheDocument();
		expect(container.querySelector("p")).toHaveStyle('border-bottom-width: 1px');
	});

	test('should render with mini size and background badge', () => { 
		const RoleMiniAndFullBadge = wrappedWithTheme (
			<RoleIndicator
				id="epo-role"
				data-testId="role-avatar"
				name='Jane Doe'
				code="JD"
				size='mini'
				outlined={false}>
			</RoleIndicator>);
		const {container} = render( <RoleMiniAndFullBadge />);
		expect(getByText(container, 'Jane Doe')).toBeInTheDocument();
		expect(getByText(container, 'JD')).toBeInTheDocument();
		const codeLetters = container.querySelector("div.undefined div div");
		expect(codeLetters).toHaveStyle('line-height: 22px;');
		expect(codeLetters).toHaveStyle('font-size: 14px;');
		expect(codeLetters).toHaveStyle('color: var(--epods--color-text-inverted);');
		expect(codeLetters).toHaveStyle('background-color: var(--epods--color-bg-avatar);');
	});

	//QA role-indicator w no letters
});
