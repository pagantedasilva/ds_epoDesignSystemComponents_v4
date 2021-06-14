import { StyleObject } from 'styletron-react';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { tabHighlightStyles, tabBorderStyles, tabListStyles, tabRootStyles } from './styles';

export const overrides = (props: any, orientation: any) => {
	const {
		headerColor,
		initTab,
		items,
		renderAll,
		activateOnFocus,
		activeKey,
		$isFocusVisible,
		isFocusVisible,
		reverse,
		...rest
	} = props;
	return {
		Root: {
			style: () => {
				return {
					...tabRootStyles(!!reverse, orientation),
				} as StyleObject;
			},
			props: {
				...rest,
				...getBaseCustomProps(props),
				'data-epo': 'epo-tabs',
				part: 'epo-tabs',
			},
		},
		TabBorder: {
			style: tabBorderStyles(props),
		},
		TabHighlight: {
			style: () => {
				return {
					...tabHighlightStyles(props),
				} as StyleObject;
			},
		},
		TabList: {
			style: () => {
				return {
					...tabListStyles(props),
				};
			},
		},
	};
};
