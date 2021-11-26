import { StyleObject } from 'styletron-react';
import { KIND } from '.';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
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

export const dialogRootStyles = (theme: typeof Theme) => {
	return {
		color: 'var(--epods--color-grey-950)',
		fontSize: 'var(--epods--font-size-p)',
		fontHeight: 'var(--epods--line-height-p)',
		fontFamily: 'var(--epods--font-base)',
		zIndex: 'var(--epods--zindex-modal)' as any,
	};
};

export const dialogDialogStyles = (props: IDummyProps, theme: typeof Theme) => {
	const { size = 'default' } = props;
	const isPresetDialogSize = ['large', 'default', 'compact', 'mini'].includes(size);
	const width = isPresetDialogSize ? ModalSizes[size] : size;

	const topPadding = isPresetDialogSize ? PaddingSizes[size].top : size;
	const rightPadding = isPresetDialogSize ? PaddingSizes[size].right : size;
	const bottomPadding = isPresetDialogSize ? PaddingSizes[size].bottom : size;
	const leftPadding = isPresetDialogSize ? PaddingSizes[size].left : size;

	return {
		position: 'relative',
		boxShadow: 'var(--epods--box-shadow-fifth-elevation)',
		zIndex: 'var(--epods--zindex-dialog)' as any,
		...paddingSize(topPadding, rightPadding, bottomPadding, leftPadding),
		...dialogDialogColor(props.kind, theme),
		width,
	};
};

// TODO change background color to var(--epods--color-grey-950) with color opacity (needed alignment with UX team)
export const dialogBackdropStyles = {
	backgroundColor: 'rgba(69, 90, 100, 0.15)',
	zIndex: 'var(--epods--zindex-modal-backdrop)' as any,
};

export const dialogHeaderTextStyles = (theme: typeof Theme, props: IDummyProps) => {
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
		fontSize: theme.dialog.headerTextSize,
		fontHeight: theme.dialog.headerTextHeight,
		fontFamily: theme.dialog.headerTextFont,
		paddingRight: '4.5rem',
		flexGrow: 1,
		color: 'var(--epods--color-text-primary)',
		...withEllipsis,
	};
};

export const dialogHeaderIconStyles = (theme: typeof Theme) => {
	return { marginRight: theme.dialog.iconMargin };
};

export const dialogCloseIconStyle = (theme: typeof Theme = {}, size = 'default') => {
	const isPresetDialogSize = ['large', 'default', 'compact', 'mini'].includes(size);
	const topPadding = isPresetDialogSize ? PaddingSizes[size].top : size;
	const rightPadding = isPresetDialogSize ? PaddingSizes[size].right : size;

	return {
		cursor: 'pointer',
		position: 'absolute',
		top: theme?.dialog?.closeIconTop || topPadding,
		right: rightPadding,
	} as StyleObject;
};

const dialogDialogColor = (kind: KIND[keyof KIND] | undefined, $theme: typeof Theme) => {
	const borderSetup = {
		...borderRadius('var(--epods--border-radius)'),
		...borderStyle('solid'),
		...borderWidth('0.1rem'),
	};
	const commonSetup = {
		color: 'var(--epods--color-text-primary)',
		fontFamily: 'var(--epods-font-secondary-semibold)',
	};
	if (kind === 'positive') {
		return {
			backgroundColor: $theme.dialog.dialogPositiveBackground,
			'--epods--color-bg': $theme.dialog.dialogPositiveBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorPositive),
			...commonSetup,
		};
	} else if (kind === 'warning') {
		return {
			backgroundColor: $theme.dialog.dialogWarningBackground,
			'--epods--color-bg': $theme.dialog.dialogWarningBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorWarning),
			...commonSetup,
		};
	} else if (kind === 'negative') {
		return {
			backgroundColor: $theme.dialog.dialogNegativeBackground,
			'--epods--color-bg': $theme.dialog.dialogNegativeBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorNegative),
			...commonSetup,
		};
	} else if (kind === 'info') {
		return {
			backgroundColor: $theme.dialog.dialogInfoBackground,
			'--epods--color-bg': $theme.dialog.dialogInfoBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorInfo),
			...commonSetup,
		};
	} else {
		return {
			backgroundColor: $theme.dialog.dialogNeutralBackground,
			'--epods--color-bg': $theme.dialog.dialogNeutralBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorNeutral),
			...commonSetup,
		};
	}
};
