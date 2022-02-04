import { focusRing } from '../../Themes/base/focusRing';
import { borderColor, borderRadius, borderWidth, marginSize, paddingSize } from '../../Utilities/utils/Theming';

export const snackbarBaseStyles = {
	display: 'inline-flex',
	maxWidth: '100%',
};

export const snackbarBaseStylesInline = {
	display: 'block',
	width: '100%',
};

export const snackbarColor = (kind: 'info' | 'positive' | 'warning' | 'negative' | undefined, $theme: any) => {
	if (kind === 'positive') {
		return {
			color: $theme.feedback.toastPositiveBackground,
			backgroundColor: $theme.colors.toastPositiveBackground,
			...borderWidth('var(--epods--border-width)'),
			'--epods--color-bg': $theme.colors.toastPositiveBackground, // TODO : confirm with Joao
			borderStyle: 'solid',
			...borderColor($theme.feedback.borderColorPositive),
		};
	} else if (kind === 'warning') {
		return {
			color: $theme.feedback.toastWarningBackground,
			backgroundColor: $theme.colors.toastWarningBackground,
			...borderWidth('var(--epods--border-width)'),
			'--epods--color-bg': $theme.colors.toastWarningBackground, // TODO : confirm with Joao
			borderStyle: 'solid',
			...borderColor($theme.feedback.borderColorWarning),
		};
	} else if (kind === 'negative') {
		return {
			color: $theme.feedback.toastNegativeBackground,
			backgroundColor: $theme.colors.toastNegativeBackground,
			'--epods--color-bg': $theme.colors.toastNegativeBackground, // TODO : confirm with Joao
			borderStyle: 'solid',
			...borderWidth('var(--epods--border-width)'),
			...borderColor($theme.feedback.borderColorNegative),
		};
	} else {
		return {
			color: $theme.feedback.toastInfoBackground,
			backgroundColor: $theme.colors.toastInfoBackground,
			...borderWidth('var(--epods--border-width)'),
			'--epods--color-bg': $theme.colors.toastInfoBackground,  // TODO : confirm with Joao
			borderStyle: 'solid',
			...borderColor($theme.feedback.borderColorInfo),
		};
	}
};

export const snackbarBaseStyle = (
	kind: 'info' | 'positive' | 'warning' | 'negative' | undefined,
	$theme: any,
	displayBlock: boolean,
) => {
	return {
		//width: 'fit-content',
		maxWidth: '100%',
		height: 'auto',
		flex: '1',
		...borderRadius('var(--epods--space-inset-xs)'),
		//TODO: Change rgba color for color palette variables
		boxShadow: displayBlock ? 'none' : 'var(--epods--box-shadow-fifth-bottom)',
		alignItems: 'center',
		fontFamily: 'var(--epods--font-base)',
		fontSize: 'var(--epods--feedback-text-font-size)',
		lineHeight: 'var(--epods--feedback-static-text-line-height)',
		verticalAlign: 'center',
		zIndex: 'var(--epods--zindex-feedback)' as any,
		...marginSize('0', '0', '0', '0'),
		...paddingSize(
			$theme.feedback.feedbackBodyPaddingTopBottom,
			$theme.feedback.feedbackBodyPaddingRightLeft,
			$theme.feedback.feedbackBodyPaddingTopBottom,
			$theme.feedback.feedbackBodyPaddingRightLeft,
		),
		...snackbarColor(kind, $theme),
	};
};

export const snackbarTitleStyle = {
	fontFamily: 'var(--epods--font-base-semibold)',
	fontSize: 'var(--epods--feedback-text-font-size)',
	color: 'var(--epods--color-text-primary)',
	marginRight: 'var(--epods--feedback-title-margin)',
	lineHeight: 'var(--epods--feedback-static-text-line-height)',
};

export const snackbarIconStyle = {
	flexShrink: 0,
	paddingRight: 'var(--epods--feedback-icon-padding-right)',
	color: 'var(--epods--color-text-primary)',
	display: 'flex',
	alighItems: 'center',
};

export const staticBodyContentStyle = {
	flexShrink: 0,
	color: 'var(--epods--color-text-primary)',
};

export const fluidBodyContentStyle = {
	flex: 1,
	fontFamily: 'var(--epods--font-base)',
	fontSize: 'var(--epods--feedback-text-font-size)',
	color: 'var(--epods--color-text-primary)',
	lineHeight: 'var(--epods--feedback-text-line-height)',
	overflow: 'hidden',
};

export const fluidBodyStyle = {
	overflow: 'hidden',
	textOverflow: 'ellipsis',
	whiteSpace: 'nowrap' as const,
	color: 'var(--epods--color-text-primary)',
};

export const snackbarBodyStyle = {
	display: 'flex',
	alignItems: 'center',
	color: 'var(--epods--color-text-primary)',
};

export const snackbarLinkStyle = {
	color: 'var(--epods--color-signal-info-icon)',
	paddingLeft: 'var(--epods--feedback-link-padding)',
	paddingRight: 'var(--epods--feedback-link-padding)',
	flexShrink: 0,
};

export const snackbarCloseStyle = {
	cursor: 'pointer',
};

export const feedbackCloseStyle = {
	marginLeft: 'var(--epods--feedback-icons-margin)',
	cursor: 'pointer',
	color: 'var(--epods--color-text-primary)',
	display: 'flex',
	alighItems: 'center',
	':focus': focusRing,
};
