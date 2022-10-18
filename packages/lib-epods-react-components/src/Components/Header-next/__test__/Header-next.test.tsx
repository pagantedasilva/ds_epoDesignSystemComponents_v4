import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { EPOLogo, EPOLogoBase64 } from '../EPOLogo';
import { HeaderProps, Header } from '../index';
import { View } from '../view';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Header-next component', () => {

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('epo logo test', () => {
		const DPComponentDefault = wrappedWithTheme(
			<div style={{ margin: 0 }}>
				<EPOLogo
					id="header-basic"
					logo={'./EPO-logo.gif'}
					appName="This is a title"
					globalMenu
					onClickGlobalMenu={() => { }}
					leftSide={<div></div>}
					rightSide={<div></div>}
					backgroundColor="white"
					zIndex={100}
				/>
			</div>,
		);
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('img')).toBeInTheDocument();
	});

	test('should work', () => {
		// TODO shortcuts & voice command errors. Needs DEV review
	});
});
