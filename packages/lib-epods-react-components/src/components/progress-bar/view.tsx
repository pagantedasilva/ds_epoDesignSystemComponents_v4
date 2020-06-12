import React from 'react';
import { ProgressBar as ProgressBarBW } from 'baseui/progress-bar';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { pBarCustomBar, pBarLabelStyle, pBarLabelStyleCustom, barProgressStyle } from './styles';
import matching from './progressBarCore';
import { Theme } from '../../themes/epo';
import { withPermissionsProps } from '../../hoc';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
	const newProps = matching(props);

	const ProgressBarComponent = () => {
		return (
			<ThemeProvider theme={Theme}>
				<ProgressBarBW
					{...newProps}
					disabled={props.allowed === false}
					overrides={{
						BarProgress: props.barType === 'custom' && {
							style: () => {
								return {
									...barProgressStyle(props.value),
								};
							},
						},
						Bar: props.barType === 'custom' && {
							style: pBarCustomBar,
						},
						Label: {
							style: props.barType === 'custom' ? pBarLabelStyleCustom : pBarLabelStyle,
						},
					}}
				/>
			</ThemeProvider>
		);
	};

	return (
		<>
			{props.engine ? (
				props.displayMode === 1 && props.allowed === false ? null : (
					<StyletronProvider value={props.engine}>
						<ProgressBarComponent />
					</StyletronProvider>
				)
			) : props.displayMode === 1 && props.allowed === false ? null : (
				<ProgressBarComponent />
			)}
		</>
	);
};

export default View;
