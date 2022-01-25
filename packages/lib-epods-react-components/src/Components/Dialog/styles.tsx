import { StyleObject } from 'styletron-react';
import { KIND } from '.';
import { borderColor, borderRadius, borderStyle, borderWidth, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps, TSize } from './types';

const ModalSizes: { [key: string]: string } = {
	large: 'var(--epods--dialog-large-size)',
	default: 'var(--epods--dialog-default-size)',
	compact: 'var(--epods--dialog-compact-size)',
	mini: 'var(--epods--dialog-mini-size)',
};

const PaddingSizes: { [key: string]: { top: string; right: string; bottom: string; left: string } } = {
	large: {
		top: 'var(--epods--dialog-large-top-padding)',
		right: 'var(--epods--dialog-large-right-padding)',
		bottom: 'var(--epods--dialog-large-bottom-padding)',
		left: 'var(--epods--dialog-large-left-padding)',
	},
	default: {
		top: 'var(--epods--dialog-default-top-padding)',
		right: 'var(--epods--dialog-default-right-padding)',
		bottom: 'var(--epods--dialog-default-bottom-padding)',
		left: 'var(--epods--dialog-default-left-padding)',
	},
	compact: {
		top: 'var(--epods--dialog-compact-top-padding)',
		right: 'var(--epods--dialog-compact-right-padding)',
		bottom: 'var(--epods--dialog-compact-bottom-padding)',
		left: 'var(--epods--dialog-compact-left-padding)',
	},
	mini: {
		top: 'var(--epods--dialog-mini-top-padding)',
		right: 'var(--epods--dialog-mini-right-padding)',
		bottom: 'var(--epods--dialog-mini-bottom-padding)',
		left: 'var(--epods--dialog-mini-left-padding)',
	},
};

export const dialogRootStyles = () => {
	return {
		color: 'var(--epods--color-text-primary)', 
		fontSize: 'var(--epods--font-size-p)',
		fontHeight: 'var(--epods--line-height-p)',
		fontFamily: 'var(--epods--font-base)',
		zIndex: 'var(--epods--zindex-modal)' as any,
	};
};

export const dialogDialogStyles = (props: IDummyProps) => {
	const { size = 'default' } = props;
	const isPresetDialogSize = ['large', 'default', 'compact', 'mini'].includes(size);
	const width = isPresetDialogSize ? ModalSizes[size] : size;

	const topPadding = isPresetDialogSize ? PaddingSizes[size].top : size;
	const rightPadding = isPresetDialogSize ? PaddingSizes[size].right : size;
	const bottomPadding = isPresetDialogSize ? PaddingSizes[size].bottom : size;
	const leftPadding = isPresetDialogSize ? PaddingSizes[size].left : size;

	return {
		position: 'relative',
		boxShadow: 'var(--epods--box-shadow-fifth-bottom)',
		zIndex: 'var(--epods--zindex-dialog)' as any,
		...paddingSize(topPadding, rightPadding, bottomPadding, leftPadding),
		...dialogDialogColor(props.kind),
		width,
	};
};

// TODO change background color to var(--epods--color-grey-950) with color opacity (needed alignment with UX team)
export const dialogBackdropStyles = {
	backgroundColor: 'rgba(69, 90, 100, 0.15)',
	zIndex: 'var(--epods--zindex-modal-backdrop)' as any,
};

export const dialogHeaderTextStyles = (props: IDummyProps) => {
	const withEllipsis = props.headerEllipsis
		? {
				textOverflow: 'ellipsis',
				width: '100%',
				overflow: 'hidden',
				wordBreak: 'break-all',
				whiteSpace: 'pre',
		  }
		: {};
	return {
		fontSize: 'var(--epods--font-size-h5)',
		lineHeight: 'var(--epods--line-height-h5)',
		fontFamily: 'var(--epods--font-base-semibold)',
		//paddingRight: '45px',
		flexGrow: 1,
		color: 'var(--epods--color-text-primary)',
		...withEllipsis,
	};
};

export const dialogHeaderIconStyles = () => {
	return { marginRight: 'var(--epods--dialog-header-icon-margin)', height: "var(--epods--dialog-header-icon-size)" };
};

export const dialogCloseIconStyle = (size = 'default') => {
	const isPresetDialogSize = ['large', 'default', 'compact', 'mini'].includes(size);
	const topPadding = isPresetDialogSize ? PaddingSizes[size].top : size;
	const rightPadding = isPresetDialogSize ? PaddingSizes[size].right : size;

	return {
		cursor: 'pointer',
		position: 'absolute',
		top: 'var(--epods--dialog-header-closeicon-top)' || topPadding,
		right: rightPadding,
	} as StyleObject;
};

const dialogDialogColor = (kind: KIND[keyof KIND] | undefined) => {
	const borderSetup = {
		...borderRadius('var(--epods--border-radius)'),
		...borderStyle('solid'),
		...borderWidth('1px'),
	};
	const commonSetup = {
		color: 'var(--epods--color-text-primary)',
		fontFamily: 'var(--epods--font-base-semibold)',
	};
	if (kind === 'positive' || kind === 'success') {
		return {
			backgroundColor: "var(--epods--color-signal-success-bg)",
			'--epods--color-bg': "var(--epods--color-signal-success-bg)",
			...borderSetup,
			...borderColor("var(--epods--color-signal-success-border)"),
			...commonSetup,
		};
	} else if (kind === 'warning') {
		return {
			backgroundColor: "var(--epods--color-signal-warning-bg)",
			'--epods--color-bg': "var(--epods--color-signal-warning-bg)",
			...borderSetup,
			...borderColor("var(--epods--color-signal-warning-border)"),
			...commonSetup,
		};
	} else if (kind === 'negative' || kind === 'error') {
		return {
			backgroundColor: "var(--epods--color-signal-error-bg)",
			'--epods--color-bg': "var(--epods--color-signal-error-bg)",
			...borderSetup,
			...borderColor("var(--epods--color-signal-error-border)"),
			...commonSetup,
		};
	} else if (kind === 'info') {
		return {
			backgroundColor: "var(--epods--color-signal-info-bg)",
			'--epods--color-bg': "var(--epods--color-signal-info-bg)",
			...borderSetup,
			...borderColor("var(--epods--color-signal-info-border)"),
			...commonSetup,
		};
	} else {
		return {
			backgroundColor: "var(--epods--color-bg-fifth-elevation)",
			'--epods--color-bg': "var(--epods--color-bg-fifth-elevation)",
			...borderSetup,
			...borderColor("var(--epods--color-border)"),
			...commonSetup,
		};
	}
};
