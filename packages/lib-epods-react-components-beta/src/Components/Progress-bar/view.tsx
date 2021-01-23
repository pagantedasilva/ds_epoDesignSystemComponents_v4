import React from 'react';
import { ProgressBar as ProgressBarBW } from 'baseui/progress-bar';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { matching } from './progressBarCore';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { overrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;

export const View = (props: EpoType) => {
	const newProps = matching(props);

	const ProgressBarComponent = () => {
		return (
			<ThemeProvider theme={Theme}>
				<ProgressBarBW
					{...newProps}
					disabled={props.allowed === false}
					overrides={overrides(props)}
				/>
			</ThemeProvider>
		);
	};

	return (
		<>
			{ props.displayMode === 1 && props.allowed === false ? null : (
				<ProgressBarComponent />
			)}
		</>
	);
};
