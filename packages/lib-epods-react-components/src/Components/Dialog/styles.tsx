import { StyleObject } from 'styletron-react';
import { KIND } from '.';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { borderColor, borderRadius, borderStyle, borderWidth, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

const ModalSizes: { [key: string]: string } = {
	large: 'var(--epods--dialog-large-size)',
	default: 'var(--epods--dialog-default-size)',
	compact: 'var(--epods--dialog-compact-size)',
	mini: 'var(--epods--dialog-mini-size)',
};

export const dialogRootStyles = (theme: typeof Theme) => {
	return {
		color: 'var(--epods--color-grey-950)',
		fontSize: 'var(--epods--font-size-p)',
		fontHeight: 'var(--epods--line-height-p)',
		fontFamily: 'var(--epods--font-secondary)',
		zIndex: 'var(--epods--zindex-modal)' as any,
	};
};

export const dialogDialogStyles = (props: IDummyProps, theme: typeof Theme) => {
	const { size = 'default' } = props;
	const isPresetDialogWidth = ['large', 'default', 'compact', 'mini'].includes(size);
	const width = isPresetDialogWidth ? ModalSizes[size] : size;

	return {
		position: 'relative',
		boxShadow: '0rem 1.6rem 3.2rem rgba(69, 90, 100, 0.3)',
		zIndex: 'var(--epods--zindex-dialog)' as any,
		...paddingSize('1.8rem', '2.6rem', '1.8rem', '2.6rem'),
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
		color: 'var(--epods--color-grey-950)',
		...withEllipsis,
	};
};

export const dialogHeaderIconStyles = (theme: typeof Theme) => {
	return { marginRight: theme.dialog.iconMargin };
};

export const dialogCloseIconStyle = (theme: typeof Theme = {}) => {
	return {
		cursor: 'pointer',
		position: 'absolute',
		top: theme?.dialog?.closeIconTop || 'var(--epods--dialog-header-closeicon-top)',
		right: theme?.dialog?.closeIconRight || 'var(--epods--dialog-header-closeicon-right)',
	} as StyleObject;
};

const dialogDialogColor = (kind: KIND[keyof KIND] | undefined, $theme: typeof Theme) => {
	const borderSetup = {
		...borderRadius('var(--epods--border-radius)'),
		...borderStyle('solid'),
		...borderWidth('0.1rem'),
	};
	const commonSetup = {
		color: 'var(--epods--color-grey-950)',
		fontFamily: 'var(--epods-font-secondary-semibold)',
	};
	if (kind === 'positive') {
		return {
			backgroundColor: $theme.dialog.dialogPositiveBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorPositive),
			...commonSetup,
		};
	} else if (kind === 'warning') {
		return {
			backgroundColor: $theme.dialog.dialogWarningBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorWarning),
			...commonSetup,
		};
	} else if (kind === 'negative') {
		return {
			backgroundColor: $theme.dialog.dialogNegativeBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorNegative),
			...commonSetup,
		};
	} else if (kind === 'info') {
		return {
			backgroundColor: $theme.dialog.dialogInfoBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorInfo),
			...commonSetup,
		};
	} else {
		return {
			backgroundColor: $theme.dialog.dialogNeutralBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorNeutral),
			...commonSetup,
		};
	}
};
