import { Delete } from 'baseui/icon';
import React from 'react';
import { snackbarBaseStyle, snackbarCloseStyle, feedbackCloseStyle } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { CloseButtonComponent } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';

export const overrides = (props: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Body: {
			style: ({ $theme }: any) => {
				return {
					...snackbarBaseStyle(props.kind, $theme, props.displayBlock),
					width: '100%',
				};
			},
			props: {
				'data-epo': `epo-feedback-${meta.version}`,
				part: `epo-feedback-${meta.version}`,
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
				...getBaseCustomProps(props),
				role: 'alert',
				id: props.id,
			},
		},
		CloseIcon: {
			style: snackbarCloseStyle,
			component: (restProps: any) => <CloseButtonComponent {...restProps} />,
		},
		InnerContainer: {
			style: () => {
				return {
					overflow: 'hidden',
				};
			},
		},
	};
};
