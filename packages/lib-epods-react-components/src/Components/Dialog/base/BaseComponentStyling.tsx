import { IDummyProps, ISmartProps } from '../types';
import { getHTMLAttributes } from '../../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../../Utilities/types/SharedProps';
import { StyleObject } from 'styletron-react';
import { dialogBackdropStyles, dialogCloseIconStyle, dialogDialogStyles, dialogRootStyles } from '../styles';
import React from 'react';
import * as meta from '../../../meta-data.json';
import { ModalProps as BaseUIDialogProps } from 'baseui/modal';

export const BaseComponentStyling = (props: BaseUIDialogProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Root: {
			style: () => {
				return {
					...dialogRootStyles(),
				};
			},
			props: {
				'data-epo': `epo-dialog-${meta.version}`,
				part: `epo-dialog-${meta.version}`,
			},
		},
		Dialog: {
			style: () => {
				return dialogDialogStyles(props as IDummyProps) as StyleObject;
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
			style: {
				color: 'var(--epods--color-text-primary)',
			},
		},
	};
};
