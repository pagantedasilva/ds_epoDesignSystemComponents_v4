import React from 'react';
import { SvgIcon } from '../SvgIcon';

export default React.memo(
	React.forwardRef((props: any, ref: any) => {
		return (
			<SvgIcon data-testid={`${'Text'}Icon`} ref={ref} {...props}>
				<path style={{ color: 'inherit' }} transform="scale(1,1)" d="M681.772 120.979c-45.294 0-84.625 8.888-117.998 26.663-32.578 18.518-58.009 43.332-76.282 74.441-17.481 31.848-26.222 67.403-26.222 106.66v475.52h-253.879v94.438h622.177v-94.438h-253.879v-488.853c0-28.888 9.536-52.959 28.607-72.216 19.866-18.518 46.089-27.778 78.667-27.778h54.829v-94.437h-56.022z" />
			</SvgIcon>
		);
	}),
);

export const Text = React.memo(
	React.forwardRef((props: any, ref: any) => {
		return (
			<SvgIcon data-testid={`${'Text'}Icon`} ref={ref} {...props}>
				<path style={{ color: 'inherit' }} transform="scale(1,1)" d="M681.772 120.979c-45.294 0-84.625 8.888-117.998 26.663-32.578 18.518-58.009 43.332-76.282 74.441-17.481 31.848-26.222 67.403-26.222 106.66v475.52h-253.879v94.438h622.177v-94.438h-253.879v-488.853c0-28.888 9.536-52.959 28.607-72.216 19.866-18.518 46.089-27.778 78.667-27.778h54.829v-94.437h-56.022z" />
			</SvgIcon>
		);
	}),
);
