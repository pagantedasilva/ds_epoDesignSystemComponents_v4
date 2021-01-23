import React from 'react';
import { ProgressBar as ProgressBarBW } from 'baseui/progress-bar';
import { ThemeProvider } from 'baseui';
import { Provider as StyletronProvider } from 'styletron-react';
import { pBarCustomBar, pBarLabelStyle, pBarLabelStyleCustom, barProgressStyle } from './styles';
import matching from './progressBarCore';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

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
						Root: {
							props: { className: props.spacing },
						},
						BarProgress: {
							style: () => {
								if (props.barType === 'thick') {
									return {
										...barProgressStyle(props.value),
									};
								} else if (props.barcolor) {
									return {
										backgroundColor: props.barcolor,
									};
								} else {
									return {
										backgroundColor: 'var(--epods--color-primary)',
									};
								}
							},
						},
						Bar: props.barType === 'thick' && {
							style: pBarCustomBar,
						},
						Label: {
							style: props.barType === 'thick' ? pBarLabelStyleCustom : pBarLabelStyle,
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
