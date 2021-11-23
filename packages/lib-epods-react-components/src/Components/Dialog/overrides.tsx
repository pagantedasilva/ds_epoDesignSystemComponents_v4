import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { StyleObject } from 'styletron-react';
import { dialogBackdropStyles, dialogCloseIconStyle, dialogDialogStyles, dialogRootStyles } from './styles';
import React from 'react';
import { MIcon } from '../Icon';
import { CloseIcon } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';

export const overrides = (props: ISmartProps, theme: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Root: {
			style: ({ $theme }: any) => {
				return {
					...dialogRootStyles($theme),
				};
			},
			props: {
				id: props.id,
				className: props.className,
				'data-epo': `epo-dialog-${meta.version}`,
				part: `epo-dialog-${meta.version}`,
			},
		},
		/* Backdrop: {
			style: {
				...dialogBackdropStyles,
			},
		}, */
		Dialog: {
			style: ({ $theme }: any) => {
				return dialogDialogStyles(props, $theme) as StyleObject;
			},
			props: {
				...getBaseCustomProps(props),
				...HTMLAttrs.dataProps,
				...HTMLAttrs.ariaProps,
			},
		},
		DialogContainer: {
			style: {
				...dialogBackdropStyles,
			},
		},
		Close: {
			props: {},
			component: ({ onClick }: any) => {
				const onKeyPress = (e: any) => {
					const enterOrSpace =
						e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar' || e.which === 13 || e.which === 32;
					if (enterOrSpace) {
						e.preventDefault();
						onClick(e);
					}
				};
				if (props.hideHeader) return null;

				return (
					<CloseIcon
						style={dialogCloseIconStyle(theme, props.size)}
						onClick={onClick}
						onKeyPress={onKeyPress}
						aria-label="Close icon"
					/>
				);
			},
		},
	};
};
