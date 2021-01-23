import React from 'react';
import { Toast as ToastBW } from 'baseui/toast';
import { IDummyProps } from './types';
import { ThemeProvider } from 'baseui';
import { Icon } from '../Icon';
import { Link } from '../Link';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import {
	notificationIconHeaderStyle,
	notificationBodyStyle,
	notificationTextStyle,
} from './styles';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { overrides } from './overrides';

type EpoType = IDummyProps & withPermissionsProps;

export const View = (props: EpoType) => {
	const time: number = props.text ? props.text.length * 300 : 1000;
	const minTime = 3000;

	let kindNotification: 'info' | 'warning' | 'negative' | 'positive' | undefined = 'positive';
	let kindIcon = 'info';
	let colorIcon = 'var(--epods--color-brand-grey)';

	if (props.kind === 'neutral') {
		// TODO: do not override positive for a other new kind, even if positivi is not being used
		kindNotification = 'positive';
		kindIcon = 'chat';
		colorIcon = 'var(--epods--color-tag-default-active)';
	}

	if (props.kind === 'warning') {
		kindNotification = 'warning';
		kindIcon = 'warning';
		colorIcon = 'var(--epods--color-icon-warning)';
	}

	if (props.kind === 'negative') {
		kindNotification = 'negative';
		kindIcon = 'error';
		colorIcon = 'var(--epods--color-icon-error)';
	}

	if (props.kind === 'info') {
		kindNotification = 'info';
		kindIcon = 'info';
		colorIcon = 'var(--epods--color-icon-info)';
	}

	let d = +'0'; // no hide
	const minAutohide = time < minTime ? minTime : time;
	if (props.autohide) {
		d = minAutohide;
		if (props.duration) {
			d = +props.duration < minAutohide ? minAutohide : +props.duration;
		}
	}

	const NotificationComponent = () => (
		<>
			<ThemeProvider theme={Theme}>
				<div className={props.spacing}>
					<ToastBW
						{...props}
						autoHideDuration={d}
						kind={kindNotification}
						overrides={overrides(kindNotification)}
					>
						<span style={notificationBodyStyle}>
							<span style={notificationIconHeaderStyle}>
								<Icon icon={kindIcon} for="notification" color={colorIcon} />
							</span>
							<span style={notificationTextStyle}>{props.text}</span>
						</span>

						{props.link &&
							props.link.url &&
							!props.link.action &&
							(props.displayMode === 2 && props.allowed === false ? null : (
								<div style={{ textAlign: 'right', marginRight: '-25px' }}>
									<Link
										url={props.link.url}
										allowed={!(props.allowed === false && props.displayMode === 0)}
									>
										{props.link.text}
									</Link>
								</div>
							))}

						{props.link &&
							props.link.action &&
							(props.displayMode === 2 && props.allowed === false ? null : (
								<div style={{ textAlign: 'right', marginRight: '-25px' }}>
									<Link
										onClick={props.link.action}
										allowed={!(props.allowed === false && props.displayMode === 0)}
									>
										{props.link.text}
									</Link>
								</div>
							))}
					</ToastBW>
				</div>
			</ThemeProvider>
		</>
	);
	return (
		<>
			{props.allowed === false && props.displayMode === 1 ? null : (
				<NotificationComponent />
			)}
		</>
	);
};
