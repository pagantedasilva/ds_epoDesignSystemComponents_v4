import React from 'react';
import { Toast as ToastBW } from 'baseui/toast';
import { IDummyProps } from './types';
import { Link } from '../Link';
import { notificationActionStyle, notificationExternalLinkStyle, notificationTextStyle } from './styles';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { overrides } from './overrides';
import { Button } from '../Button';
import { styled, useStyletron } from '../../Themes';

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

	return (
		<ToastBW {...props} kind={undefined} overrides={overrides(props) as any}>
			<span style={notificationTextStyle}>{textToShow}</span>
			{props.children}
			{props.externalLink || props.link ? (
				<div style={notificationActionStyle}>
					{props.externalLink &&
						(props.displayMode === 2 && props.allowed === false ? null : (
							<Button
								className={css(props.link ? (notificationExternalLinkStyle as any) : undefined)}
								theme="tertiary"
								onClick={props.externalLink.action ? props.externalLink.action : undefined}
								disabled={props.allowed === false} // TODO: use withPermission HOC
							>
								{props.externalLink.text}
							</Button>
						))}
					{props.link &&
						(props.displayMode === 2 && props.allowed === false ? null : (
							<Link
								href={props.link.url ? props.link.url : undefined}
								onClick={props.link.action ? props.link.action : undefined}
								disabled={props.allowed === false}
								tabIndex={0}
							>
								{props.link.text}
							</Link>
						))}
				</div>
			) : null}
		</ToastBW>
	);
};

export const NotificationFooter = styled('div', ({ $theme }: any) => {
	return {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginTop: 'var(--epods--space-inset-m)',
		width: '100%',
	};
});
