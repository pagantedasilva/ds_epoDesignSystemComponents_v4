import { focusRingOutline } from '../../Themes/base/focusRing';
import { StyleObject } from 'styletron-react';
import { borderColor, borderStyle, borderWidth, marginSize, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

export const PanelContainerStyles = () => {
	return {
		style: ({ $theme }: any) => {
			return {
				//TODO: Change hex/rgba colors for color palette variables
				boxShadow: '0px 2px 4px rgba(94, 124, 143, 0.15)',
				...borderColor($theme.panel.panelBorderColor),
				...borderStyle('solid'),
				...borderWidth('1px'),
			} as StyleObject;
		},
	};
};

export const panelContentStyles = () => {
	return {
		style: ({ $theme }: any) => {
			return {
				...paddingSize('0', '0', '0', '0'),
				transitionDuration: '0s',
				backgroundColor: 'var(--epods--color-bg-second-elevation)',
				color: $theme.panel.panelTextColor,
			} as StyleObject;
		},
	};
};

export const contentStyles = (props: IDummyProps, $theme: any) => {
	return {
		...marginSize('0', $theme.panel.panelPadding, $theme.panel.panelPadding, $theme.panel.panelPadding),
		...paddingSize($theme.panel.panelPadding, '0', '0', '0'),
		borderTopColor: $theme.panel.panelBorderColor,
		borderTopStyle: 'solid',
		borderTopWidth: '1px',
		color: $theme.panel.panelTextColor,
		fontFamily: 'var(--epods--font-base)',
		fontSize: 'var(--epods--panel-content_text-size)',
		fontWeight: 'normal', // reset
		lineHeight: $theme.panel.panelContentTextHeight,
	} as StyleObject;
};

export const panelHeaderStyles = (props: any, HTMLAttrs: any) => {
	const ellipsis = props.headerEllipsis ? {
		whiteSpace: 'nowrap',
		overflow: 'hidden',
		textOverflow: 'ellipsis',
	} : {}
	return {
		style: ({ $theme, $isFocused }: any) => {
			return {
				color: $theme.panel.panelTextColor,
				fontSize: $theme.panel.panelHeaderTextSize,
				...borderWidth('0'),
				justifyContent: 'flex-end',
				flexFlow: 'row-reverse',
				outline: $isFocused ? '2px solid ' + $theme.colors.focus : undefined,
				outlineOffset: '0',
				//...ellipsis, //TODO: to implement like card, need layout
				backgroundColor: 'var(--epods--color-bg-second-elevation)',
				...paddingSize(
					$theme.panel.panelPadding,
					$theme.panel.panelPadding,
					$theme.panel.panelPadding,
					$theme.panel.panelPadding,
				),
				':hover': {
					color: $theme.panel.panelTextColor,
				},
				':focus': {
					...focusRingOutline
				}
			} as StyleObject;
		},
	};
};
