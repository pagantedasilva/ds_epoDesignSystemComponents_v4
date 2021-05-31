import { StyleObject } from 'styletron-react';
import { KIND } from '.';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { borderColor, borderRadius, borderStyle, borderWidth, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

export const dialogRootStyles = (theme: typeof Theme) => {
	return {
		color: theme.dialog.dialogTextColor,
		fontSize: 'var(--epods--font-size-p)',
		fontHeight: 'var(--epods--line-height-p)',
		fontFamily: 'var(--epods--font-secondary)',
	};
};

export const dialogDialogStyles = (props: IDummyProps, theme: typeof Theme) => {
	return {
		position: 'relative',
		boxShadow: '0px 16px 32px rgba(69, 90, 100, 0.3)',
		...paddingSize('18px', '26px', '18px', '26px'),
		...dialogDialogColor(props.kind, theme),
	};
};

export const dialogBackdropStyles = {
	backgroundColor: 'var(--epods--color-bluegrey-950)',
	opacity: 0.15,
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
		paddingRight: '45px',
		flexGrow: 1,
		...withEllipsis,
	};
};

export const dialogHeaderIconStyles = (theme: typeof Theme) => {
	return { marginRight: theme.dialog.iconMargin };
};

export const dialogCloseIconStyle = (theme: typeof Theme) => {
	return {
		cursor: 'pointer',
		position: 'absolute',
		top: theme.dialog.closeIconTop,
		right: theme.dialog.closeIconRight,
	} as StyleObject;
};

const dialogDialogColor = (kind: KIND[keyof KIND] | undefined, $theme: typeof Theme) => {
	const borderSetup = {
		...borderRadius('4px'),
		...borderStyle('solid'),
		...borderWidth('1px'),
	};
	if (kind === 'positive') {
		return {
			backgroundColor: $theme.dialog.dialogPositiveBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorPositive),
			color: $theme.dialog.dialogPositiveText,
		};
	} else if (kind === 'warning') {
		return {
			backgroundColor: $theme.dialog.dialogWarningBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorWarning),
			color: $theme.dialog.dialogWarningText,
		};
	} else if (kind === 'negative') {
		return {
			backgroundColor: $theme.dialog.dialogNegativeBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorNegative),
			color: $theme.dialog.dialogNegativeText,
		};
	} else if (kind === 'info') {
		return {
			backgroundColor: $theme.dialog.dialogInfoBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorInfo),
			color: $theme.dialog.dialogInfoText,
		};
	} else {
		return {
			backgroundColor: $theme.dialog.dialogNeutralBackground,
			...borderSetup,
			...borderColor($theme.dialog.borderColorNeutral),
			color: $theme.dialog.dialogNeutralText,
		};
	}
};
