import { Delete } from 'baseui/icon';
import React from 'react';
import { notificationBaseStyle, notificationCloseStyle } from './styles';
import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import * as meta from '../../meta-data.json';

const CloseComponent = React.forwardRef(({ onClick, ...props }: any, ref: any) => {
	const onKeyPress = (e: any) => {
		const enterOrSpace =
			e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
		if (enterOrSpace) {
			e.preventDefault();
			onClick(e);
		}
	};
	return (
		<div
			style={notificationCloseStyle}
			ref={ref}
			role="button"
			tabIndex={0}
			onClick={onClick}
			onKeyPress={onKeyPress}
			aria-label="Close icon"
		>
			<Delete color="var(--epods--color-text-primary)" />
		</div>
	);
});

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
				'data-epo': `epo-notification-${meta.version}`,
				part: `epo-notification-${meta.version}`,
				className: props.className,
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
				...getBaseCustomProps(props),
				id: props.id,
			},
		},
		CloseIcon: {
			component: CloseComponent,
		},
	};
};
