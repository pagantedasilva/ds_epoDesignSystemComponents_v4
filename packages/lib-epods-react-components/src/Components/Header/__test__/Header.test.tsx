import React from 'react';
import { render, screen } from '@testing-library/react';

import { Header } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Header component', () => {
	xtest('is rendered with apps base icon', () => {
		const DPComponent = wrappedWithTheme(
			<div style={{ margin: 0 }}>
				<Header
					id="header-basic"
					logo={'./EPO-logo.gif'}
					appName="This is a title"
					globalMenu
					onClickGlobalMenu={() => {}}
					leftSide={<div></div>}
					rightSide={<div></div>}
					backgroundColor="white"
					zIndex={100}
				/>
			</div>,
		);
		render(<DPComponent />);

		expect(screen.getByText('apps')).toBeInTheDocument();
	});
});
