import React from 'react';
import { Step as StepBW } from 'baseui/progress-steps';
import { IDummyProps } from './types';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { stepStyle, stepTitleStyle, stepCurrentStyle } from '../progress-steps/styles';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
	return (
		<ThemeProvider theme={Theme}>
			<StepBW
				{...props}
				overrides={{
					Root: {
						style: stepStyle,
					},
					Title: {
						style: props.isActive ? stepTitleStyle : stepCurrentStyle,
					},
				}}
			>
				{props.children}
			</StepBW>
		</ThemeProvider>
	);
};

export default View;
