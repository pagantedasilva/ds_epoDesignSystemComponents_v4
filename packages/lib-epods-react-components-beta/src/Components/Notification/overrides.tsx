import { Delete } from 'baseui/icon';
import React from 'react';
import { notificationBaseStyle, notificationCloseStyle } from './styles';
import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

export const overrides = (props: ISmartProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
	const kindNotification = props.theme;
	return {
		Body: {
			style: ({ $theme }: any) => {
				return {
					...notificationBaseStyle(kindNotification, $theme),
				};
			},
			props: {
				'data-epo': 'epo-notification',
                className: props.className,
                ...HTMLAttrs.dataProps,
                ...HTMLAttrs.ariaProps,
                key: props.HtmlKey,
                ref: props.HtmlRef,
                title: props.HtmlTitle,
                id: props.id,
			},
		},
		CloseIcon: {
			component: ({ onClick }: any) => {
				const onKeyPress = (e: any) => {
					const enterOrSpace =
						e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
					if (enterOrSpace) {
						e.preventDefault();
						onClick(e);
					}
				};
				return (
					<div style={notificationCloseStyle} role="button" tabIndex={0} onClick={onClick} onKeyPress={onKeyPress} aria-label="Close icon">
						<Delete color="var(--epods--color-grey-950)" />
					</div>
				);
			},
		},
	};
};
