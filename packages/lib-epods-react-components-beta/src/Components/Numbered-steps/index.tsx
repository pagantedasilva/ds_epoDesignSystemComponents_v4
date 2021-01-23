import React from 'react';
import { NumberedStep as NumberedStepBW } from 'baseui/progress-steps';
import { BaseProvider } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { withPermissions  } from '../../Utilities/hoc/withPermissions';
import { overrides } from './overrides';

const ONumberedStep = (props: any) => {
	return (
		<BaseProvider theme={Theme}>
			<NumberedStepBW
				{...props}
				overrides={overrides(props)}
			>
				{props.children}
			</NumberedStepBW>
		</BaseProvider>
	);
};

export const NumberedStep = withPermissions(ONumberedStep);
