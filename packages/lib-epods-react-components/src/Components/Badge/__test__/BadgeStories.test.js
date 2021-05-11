import { Info, Themes } from '../storybook/Badge.stories';
import { render, screen } from '@testing-library/react';

import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { Badge } from '../index';

describe('Badge component story tests', () => {
	// ================================== TEST ==================================
	test('should render Info', () => {
		var renderResult = render(<Info root-props={{ role: 'badge' }}>badge</Info>);
		expect(renderResult.getByRole('badge').textContent).toBe('badge');
	});

	// ================================== TEST ==================================
	test('Renders without crashing', () => {
		const div = document.createElement('div');
		ReactDOM.render(<Badge data-role="badge"></Badge>, div);
		//console.log('div: ' + div);
		//expect(screen.getByRole('badge')).toBe(/badge/i);
	});

	// ================================== TEST ==================================
	test('Snapshot render Info successfully', () => {
		const badgeInfo = render(
			<Info>
				<div>This is a div to test snapshots of the Badge component's story Info.</div>
			</Info>,
		);
		//Badge snapshot reference should match the new snapshot
		expect(badgeInfo.container).toMatchSnapshot();
	});

	// ================================== TEST ==================================
	test('Snapshot render Themes successfully', () => {
		const badgeThemes = render(
			<Themes>
				<div>This is a div to test snapshots of the Badge component's story Themes.</div>
			</Themes>,
		);
		//Badge snapshot reference should match the new snapshot
		expect(badgeThemes.container).toMatchSnapshot();
	});
});
