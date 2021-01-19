import React from 'react';
import { ThemeProvider } from 'baseui';
import { Toast } from 'baseui/toast';
import { Link } from '../Link';
import { Icon } from '../Icon';
import { Provider as StyletronProvider } from 'styletron-react';

import {
	snackbarBaseStyle,
	snackbarCloseStyle,
	snackbarLinkStyle,
	snackbarTextStyle,
	snackbarIconStyle,
	snackbarBodyStyle,
	snackbarTitleStyle,
	fluidBodyStyle,
	staticBodyStyle,
	fluidBodyContentStyle,
	staticBodyContentStyle,
} from './styles';
import { Theme } from '../../Themes/epo';
import { withPermissionsProps } from '../../Utilities/hoc';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
	const time: number = props.text ? props.text.length * 300 : 1000;
	const minTime = 3000;
	let kindToast: 'info' | 'positive' | 'warning' | 'negative' | undefined = 'info';
	let kindIcon = 'info';
	let colorIcon = 'var(--epods--color-blue-900)';

	if (props.kind === 'positive') {
		kindToast = 'positive';
		kindIcon = 'check';
		colorIcon = 'var(--epods--color-lightgreen-900)';
	}

	if (props.kind === 'warning') {
		kindToast = 'warning';
		kindIcon = props.kind;
		colorIcon = 'var(--epods--color-amber-900)';
	}

	if (props.kind === 'negative') {
		kindToast = 'negative';
		kindIcon = 'error';
		colorIcon = 'var(--epods--color-deeporange-900)';
	}

	let d = +'0'; // no hide
	const minAutohide = time < minTime ? minTime : time;
	if (props.autohide) {
		d = minAutohide;
		if (props.duration) {
			d = +props.duration < minAutohide ? minAutohide : +props.duration;
		}
	}

	const { allowed, displayMode, denied, ...rest } = props;

	const contentLength =
		(props.title ? props.title.length : 0) + props.text.length + (props.link ? props.link?.text?.length : 0);
	const limit = 150;
	let textToShow = props.text;
	if (contentLength > 150) {
		textToShow = props.text.substring(0, limit) + '...';
	}
	textToShow = props.text; //TODO: make a decision

	const FeedbackComponent = () => {
		return (
			<ThemeProvider theme={Theme}>
				<div className={props.spacing}>
					<Toast
						{...props}
						kind={kindToast}
						autoHideDuration={d}
						overrides={{
							Body: {
								style: ({ $theme }) => {
									return {
										...snackbarBaseStyle(kindToast, $theme),
									};
								},
								props: {
									'data-epo': 'epo-feedback',
								},
							},
							CloseIcon: {
								style: snackbarCloseStyle,
							},
						}}
					>
						<div style={snackbarBodyStyle}>
							<div id="startStatic" style={staticBodyStyle}>
								<div id="startStaticContent" style={staticBodyContentStyle}>
									<div style={snackbarIconStyle}>
										<Icon icon={kindIcon} color={colorIcon}></Icon>
									</div>
									<span style={snackbarTitleStyle}>
										{props.kind === 'info'
											? 'Information:'
											: props.kind === 'negative'
											? 'Error:'
											: props.kind === 'positive'
											? 'Success:'
											: props.kind === 'warning'
											? 'Warning:'
											: ' '}
									</span>
								</div>
							</div>
							<div id="fluid" style={fluidBodyStyle}>
								<div id="fluid-content" style={fluidBodyContentStyle}>
									{textToShow}
								</div>
							</div>
							<div id="finalStatic" style={staticBodyStyle}>
								<div id="finalStaticContent" style={staticBodyContentStyle}>
									{props.link &&
										props.link.url &&
										!props.link.action &&
										(props.displayMode === 2 && props.allowed === false ? null : (
											<div style={snackbarLinkStyle}>
												<Link
													url={props.link.url}
													allowed={allowed}
													displayMode={displayMode}
													denied={denied}
												>
													{props.link.text}
												</Link>
											</div>
										))}
									{props.link &&
										props.link.action &&
										(props.displayMode === 2 && props.allowed === false ? null : (
											<div style={snackbarLinkStyle}>
												<Link
													onClick={props.link.action}
													allowed={allowed}
													displayMode={displayMode}
													denied={denied}
												>
													{props.link.text}
												</Link>
											</div>
										))}
								</div>
							</div>
						</div>
					</Toast>
				</div>
			</ThemeProvider>
		);
	};
	return (
		<>
			{props.engine ? (
				<StyletronProvider value={props.engine}>
					<FeedbackComponent />
				</StyletronProvider>
			) : (
				<FeedbackComponent />
			)}
		</>
	);
};

export default View;
