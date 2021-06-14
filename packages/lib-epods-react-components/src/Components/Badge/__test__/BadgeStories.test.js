import { Info, Themes } from '../storybook/Badge.stories';
import { render } from '@testing-library/react';

import * as React from 'react';

describe('Badge component story tests', () => {
	test('should render Info', () => {
		var renderResult = render(<Info root-props={{ role: 'badge' }}>badge</Info>);
		expect(renderResult.getByRole('badge').textContent).toBe('badge');
	});


	test('Snapshot render Info successfully', () => {
		const badgeInfo = render(
			<Info>
				<div>This is a div to test snapshots of the Badge component's story Info.</div>
			</Info>,
		);
		expect(badgeInfo.container).toMatchSnapshot();
	});

	test('Snapshot render Themes successfully', () => {
		const badgeThemes = render(
			<Themes>
				<div>This is a div to test snapshots of the Badge component's story Themes.</div>
			</Themes>,
		);
		expect(badgeThemes.container).toMatchSnapshot();
	});
});
