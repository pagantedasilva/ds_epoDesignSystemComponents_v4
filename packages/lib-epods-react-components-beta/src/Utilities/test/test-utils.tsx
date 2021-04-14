import * as React from 'react';

import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
import { BaseProvider } from 'baseui';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

const engine = new Styletron();

export const resizeWindow = (x: number) => {
	// Change the viewport to 500px.
	//global.innerWidth = 500;
	// Trigger the window resize event.
	//global.dispatchEvent(new Event('resize'));

	//Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 500 });
	///global.window.innerWidth = x;
	//window.innerHeight = y;
	window = Object.assign(window, { innerWidth: x });
	window.dispatchEvent(new Event('resize'));
};

export const withStyletronProvider = (Component: React.ComponentType<any>) =>
	function withStyletronProviderHOC(props: {}) {
		return (
			<StyletronProvider value={engine}>
				<Component {...props} />
			</StyletronProvider>
		);
	};

export const withThemeProvider = (Component: React.ComponentType<any>) =>
	function withThemeProviderHOC(props: {}) {
		return (
			<BaseProvider theme={Theme}>
				<Component {...props} />
			</BaseProvider>
		);
	};
