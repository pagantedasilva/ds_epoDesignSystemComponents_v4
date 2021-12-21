import { Delete } from 'baseui/icon';
import React from 'react';
import { notificationBaseStyle, notificationCloseStyle } from './styles';
import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { Tooltip } from '../Tooltip';
import { Button } from '../Button';
import { paddingSize, CloseButtonComponent } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';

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
		InnerContainer: {
			style: () => {
				return {
					width: 'calc(100% - 22px)',
				};
			},
		},
		CloseIcon: {
			// TODO: add florinel's lint-tab fix
			component: (restProps: any) => <CloseButtonComponent {...restProps} />,
		},
	};
};
