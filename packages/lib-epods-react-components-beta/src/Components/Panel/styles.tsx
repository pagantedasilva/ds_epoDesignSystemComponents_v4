import { StyleObject } from 'styletron-react';
import { borderColor, borderStyle, borderWidth, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';

/* eslint-disable @typescript-eslint/no-unused-vars */
export const baseAccordeonStyle = {};

export const panelContentStyles = () => {
	return {
		style: ({ $theme }: any) => {
			return {
				...paddingSize(
					// 'var(--epods--space-inset-m)',
					// 'var(--epods--space-inset-m)',
					// 'var(--epods--space-inset-m)',
					// 'var(--epods--space-inset-m)',
					$theme.panel.panelPadding, // these styles are not applied
					$theme.panel.panelPadding,
					$theme.panel.panelPadding,
					$theme.panel.panelPadding,
				),
				transitionDuration: '0s',
				backgroundColor: 'var(--epods--color-white)',
				color: $theme.panel.panelTextColor,
				fontFamily: 'var(--epods--font-secondary)',
				fontSize: 'var(--epods--panel-content_text-size)',
				lineHeight: $theme.panel.panelContentTextHeight,
			} as StyleObject;
		},
	};
};

export const panelPanelConatinerStyles = (props: IDummyProps, HTMLAttrs: any) => {
	return {
		style: {
			marginLeft: '0',
			...borderStyle('solid'),
			...borderWidth('1px'),
			...borderColor('#c0c5c7'),
		} as StyleObject,
		props: {
			'data-epo': 'epo-panel',
			id: props.id,
			...HTMLAttrs.dataProps,
			...HTMLAttrs.ariaProps,
			className: props.className && props.className,
			title: props.title,
			...getBaseCustomProps(props),
		},
	};
};

export const panelHeaderStyles = {
	style: {
		border: '1px solid var(--epods--color-bluegrey-100)',
		boxShadow: `0px 2px 4px rgba(94, 124, 143, 0.15)`,
		justifyContent: 'start',
		paddingLeft: '45px',
		position: 'relative',
		fontSize: 'var(--epods--font-size-h4)',
	},
};
