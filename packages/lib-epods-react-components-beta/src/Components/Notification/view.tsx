import React from 'react';
import { Toast as ToastBW } from 'baseui/toast';
import { IDummyProps } from './types';
import { ThemeProvider } from 'baseui';
import { Link } from '../Link';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { notificationActionStyle, notificationExternalLinkStyle, notificationTextStyle } from './styles';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { overrides } from './overrides';
import { Button } from '../Button';

type EpoType = IDummyProps & withPermissionsProps;

export const View = (props: EpoType) => {
	const time: number = props.text ? props.text.length * 300 : 1000;
	const minTime = 3000;

	let d = +'0'; // no hide
	const minAutohide = time < minTime ? minTime : time;
	if (props.autohide) {
		d = minAutohide;
		if (props.duration) {
			d = +props.duration < minAutohide ? minAutohide : +props.duration;
		}
	}

	const contentLength =
		props.text.length +
		(props.externalLink ? props.externalLink.text.length : 0) +
		(props.link ? props.link?.text?.length : 0);
	const limit =
		150 - (props.externalLink ? props.externalLink.text.length : 0) - (props.link ? props.link?.text?.length : 0);
	let textToShow = props.text;
	if (contentLength > 150) {
		textToShow = props.text.substring(0, limit) + '';
	}

	const NotificationComponent = () => (
		<>
			<ThemeProvider theme={Theme}>
				<div className={props.spacing}>
					<ToastBW {...props} autoHideDuration={d} kind={props.kind} overrides={overrides(props.kind)}>
						<span style={notificationTextStyle}>{textToShow}</span>
						{props.externalLink || props.link ? (
							<div style={notificationActionStyle}>
								{props.externalLink &&
									(props.displayMode === 2 && props.allowed === false ? null : (
										<span style={props.link ? notificationExternalLinkStyle : undefined}>
											<Button
												theme="tertiary"
												onClick={
													props.externalLink.action ? props.externalLink.action : undefined
												}
												// allowed={!(props.allowed === false && props.displayMode === 0)} // TODO: use withPermission HOC
											>
												{props.externalLink.text}
											</Button>
										</span>
									))}
								{props.link &&
									(props.displayMode === 2 && props.allowed === false ? null : (
										<Link
											url={props.link.url ? props.link.url : undefined}
											onClick={props.link.action ? props.link.action : undefined}
											allowed={!(props.allowed === false && props.displayMode === 0)}
											tabIndex={0}
										>
											{props.link.text}
										</Link>
									))}
							</div>
						) : null}
					</ToastBW>
				</div>
			</ThemeProvider>
		</>
	);
	return <>{props.allowed === false && props.displayMode === 1 ? null : <NotificationComponent />}</>;
};
