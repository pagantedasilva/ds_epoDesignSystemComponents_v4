import React from 'react';
import { Toast as ToastBW } from 'baseui/toast';
import { IDummyProps } from './types';
import { Link } from '../Link';
import { notificationActionStyle, notificationExternalLinkStyle, notificationTextStyle } from './styles';
import { overrides as customOverrides } from './overrides';
import { Button } from '../Button';
import { styled, useStyletron } from '../../Themes';
import { mergeOverrides } from 'baseui';

type EpoType = IDummyProps;

const limitText = (text: string, characterLimit = 200) => {
	if (text.length > characterLimit) {
		return text.substring(0, characterLimit) + '...';
	}
	return text;
};

export const View = React.forwardRef((props: EpoType, ref: any) => {
	const [css] = useStyletron();
	const { overrides, ...rest } = props;
	const textToShow = props.text ? limitText(props.text) : undefined;

	return (
		<ToastBW
			ref={ref}
			{...rest}
			kind={undefined}
			overrides={overrides ? mergeOverrides(customOverrides(rest), overrides) : customOverrides(rest)}
		>
			{props.title && (
				<div>
					<h4
						className={css({
							marginTop: 'var(--epods--space-inset-s)',
							color: 'var(--epods--color-text-primary)',
						})}
					>
						{props.title}
					</h4>
				</div>
			)}
			<span style={notificationTextStyle}>{textToShow}</span>
			{props.children}
			{(props.externalLink || props.link) && (
				<div style={notificationActionStyle}>
					{props.externalLink && (
						<Button
							className={css(props.link ? notificationExternalLinkStyle : {})}
							theme="tertiary"
							onClick={props.externalLink.action}
						>
							{props.externalLink.text}
						</Button>
					)}
					{props.link && (
						<Link href={props.link.url} onClick={props.link.action} tabIndex={0}>
							{props.link.text}
						</Link>
					)}
				</div>
			)}
		</ToastBW>
	);
});

export const NotificationFooter = styled('div', () => {
	return {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginTop: 'var(--epods--space-inset-m)',
		width: '100%',
	};
});
