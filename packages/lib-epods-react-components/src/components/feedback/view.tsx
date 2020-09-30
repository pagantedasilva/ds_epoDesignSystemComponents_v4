import React from 'react';
import { ThemeProvider } from 'baseui';
import { Toast } from 'baseui/toast';
import { Link } from '../link';
import { Icon } from '../icon';
import { Provider as StyletronProvider } from 'styletron-react';

import {
	snackbarBaseStyle,
	snackbarCloseStyle,
	snackbarLinkStyle,
	snackbarTextStyle,
	snackbarIconStyle,
	snackbarBodyStyle,
} from './styles';
import { Theme } from '../../themes/epo';
import { withPermissionsProps } from '../../hoc';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;

const View = (props: EpoType) => {
	const time: number = props.text ? props.text.length * 300 : 1000;
	const minTime = 3000;
	let kindToast: 'info' | 'positive' | 'warning' | 'negative' | undefined = 'info';
	let kindIcon = 'info';
	let colorIcon = 'var(--epods--color-icon-info)';

	if (props.kind === 'positive') {
		kindToast = 'positive';
		kindIcon = 'check_circle';
		colorIcon = 'var(--epods--color-icon-success)';
	}

	if (props.kind === 'warning') {
		kindToast = 'warning';
		kindIcon = props.kind;
		colorIcon = 'var(--epods--color-icon-warning)';
	}

	if (props.kind === 'negative') {
		kindToast = 'negative';
		kindIcon = 'error';
		colorIcon = 'var(--epods--color-icon-error)';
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
								style: snackbarBaseStyle(kindToast),
							},
							CloseIcon: {
								style: snackbarCloseStyle,
							},
						}}
					>
						<span style={snackbarBodyStyle}>
							<span style={snackbarIconStyle}>
								<Icon icon={kindIcon} color={colorIcon}></Icon>
							</span>
							<span style={snackbarTextStyle}>{props.text}</span>

							{props.link &&
								props.link.url &&
								!props.link.action &&
								(props.displayMode === 2 && props.allowed === false ? null : (
									<span style={snackbarLinkStyle}>
										<Link
											url={props.link.url}
											allowed={allowed}
											displayMode={displayMode}
											denied={denied}
										>
											{props.link.text}
										</Link>
									</span>
								))}
							{props.link &&
								props.link.action &&
								(props.displayMode === 2 && props.allowed === false ? null : (
									<span style={snackbarLinkStyle}>
										<Link
											onClick={props.link.action}
											allowed={allowed}
											displayMode={displayMode}
											denied={denied}
										>
											{props.link.text}
										</Link>
									</span>
								))}
						</span>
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
