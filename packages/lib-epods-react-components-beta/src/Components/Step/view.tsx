import React from 'react';
import { Step as StepBW } from 'baseui/progress-steps';
import { IDummyProps } from './types';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { overrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;

export const View = (props: EpoType) => {
	return (
		<ThemeProvider theme={Theme}>
			<StepBW
				{...props}
				overrides={overrides(props)}
			>
				{props.children}
			</StepBW>
		</ThemeProvider>
	);
};
