import React from 'react';
import { Slider as SliderBW } from 'baseui/slider';
import { ThemeProvider } from 'baseui';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { overrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;

const SliderComponent = (props: any) => {
	return (
		<ThemeProvider theme={Theme}>
			<div className={props.spacing}>
				<SliderBW
					{...props}
					disabled={props.disabled || props.allowed === false}
					overrides={overrides(props)}
				/>
			</div>
		</ThemeProvider>
	);
};

export const View = (props: EpoType) => {
	return (
		<>
			{props.displayMode === 1 && props.allowed === false ? null : (
				<SliderComponent {...props} />
			)}
		</>
	);
};
