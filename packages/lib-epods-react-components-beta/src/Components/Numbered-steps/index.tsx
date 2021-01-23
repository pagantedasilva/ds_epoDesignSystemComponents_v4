import React from 'react';
import { NumberedStep as NumberedStepBW } from 'baseui/progress-steps';

import { ThemeProvider } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

import {
	stepStyle,
	stepTitleStyle,
	stepInnerStyle,
	stepCurrentStyle,
	stepContentStyle,
} from '../progress-steps/styles';
import { withPermissions  } from '../../Utilities/hoc/withPermissions';

const ONumberedStep = (props: any) => {
	return (
		<ThemeProvider theme={Theme}>
			<NumberedStepBW
				{...props}
				overrides={{
					Root: {
						style: stepStyle,
					},
					Title: {
						style: props.isActive ? stepCurrentStyle : stepTitleStyle,
					},
					InnerIcon: {
						style: stepInnerStyle,
					},
					Description: {
						style: stepContentStyle,
					},
				}}
			>
				{props.children}
			</NumberedStepBW>
		</ThemeProvider>
	);
};

export const NumberedStep = withPermissions(ONumberedStep);
