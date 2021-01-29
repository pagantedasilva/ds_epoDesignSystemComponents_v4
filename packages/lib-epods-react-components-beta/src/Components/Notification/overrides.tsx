import { Delete } from 'baseui/icon';
import React from 'react';
import { notificationBaseStyle, notificationCloseStyle } from './styles';

export const overrides = (kindNotification: any) => {
	return {
		Body: {
			style: ({ $theme }: any) => {
				return {
					...notificationBaseStyle(kindNotification, $theme),
				};
			},
			props: {
				'data-epo': 'epo-notification',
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
