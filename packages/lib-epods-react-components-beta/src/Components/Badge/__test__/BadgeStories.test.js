import { Info, Themes } from '../storybook/Badge.stories';
import { render, screen } from '@testing-library/react';

import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { Badge } from '../index';
import { shallow } from 'enzyme';

describe('Badge component story tests', () => {
	test('should render Info', () => {
		var renderResult = render(<Info root-props={{ role: 'badge' }}>badge</Info>);

		expect(renderResult.getByRole('badge').textContent).toBe('badge');
	});

	test('Renders without crashing', () => {
		const div = document.createElement('div');
		ReactDOM.render(<Badge data-role="badge"></Badge>, div);
		//console.log('div: ' + div);
		//expect(screen.getByRole('badge')).toBe(/badge/i);
	});
});
