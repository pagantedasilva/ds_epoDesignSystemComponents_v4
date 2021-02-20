import React from 'react';
import { Toast as ToastBW } from 'baseui/toast';
import { IDummyProps } from './types';
import { Link } from '../Link';
import { notificationActionStyle, notificationExternalLinkStyle, notificationTextStyle } from './styles';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { overrides } from './overrides';
import { Button } from '../Button';
import { useStyletron } from '../../Themes';

type EpoType = IDummyProps & withPermissionsProps;

export const View = (props: EpoType) => {
	const [css, theme] = useStyletron();

	const contentLength =
		props.text.length +
		(props.externalLink ? props.externalLink.text.length : 0) +
		(props.link ? props.link?.text?.length : 0);
	const limit =
		200 - (props.externalLink ? props.externalLink.text.length : 0) - (props.link ? props.link?.text?.length : 0);
	let textToShow = props.text;
	if (contentLength > 200) {
		textToShow = props.text.substring(0, limit) + '';
	}

	const NotificationComponent = () => (
		<div className={props.className}>
			<ToastBW {...props} kind={undefined} overrides={overrides(props) as any}>
				<span style={notificationTextStyle}>{textToShow}</span>
				{props.children}
				{props.externalLink || props.link ? (
					<div style={notificationActionStyle}>
						{props.externalLink &&
							(props.displayMode === 2 && props.allowed === false ? null : (
								<Button
									className={css(props.link ? notificationExternalLinkStyle as any : undefined)}
									theme="tertiary"
									onClick={
										props.externalLink.action ? props.externalLink.action : undefined
									}
								// allowed={!(props.allowed === false && props.displayMode === 0)} // TODO: use withPermission HOC
								>
									{props.externalLink.text}
								</Button>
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
	);
	return <>{props.allowed === false && props.displayMode === 1 ? null : <NotificationComponent />}</>;
};
