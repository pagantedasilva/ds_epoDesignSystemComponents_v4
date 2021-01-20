import { styled } from 'baseui';
import { StyleObject } from 'styletron-react';

export const snackbarColor = (kind: 'info' | 'positive' | 'warning' | 'negative' | undefined, $theme: any) => {
	if (kind === 'positive') {
		return {
			color: $theme.feedback.toastPositiveBackground,
			border: '1px solid',
			borderColor: $theme.feedback.borderColorPositive,
		};
	} else if (kind === 'warning') {
		return {
			color: $theme.feedback.toastWarningBackground,
			border: '1px solid',
			borderColor: $theme.feedback.borderColorWarning,
		};
	} else if (kind === 'negative') {
		return {
			color: $theme.feedback.toastNegativeBackground,
			border: '1px solid',
			borderColor: $theme.feedback.borderColorNegative,
		};
	} else {
		return {
			color: $theme.feedback.toastInfoBackground,
			border: '1px solid',
			borderColor: $theme.feedback.borderColorInfo,
		};
	}
};

//TODO: kind properties should be defined in props and here call the typing of this prop
export const snackbarBaseStyle = (kind: 'info' | 'positive' | 'warning' | 'negative' | undefined, $theme: any) => {
	return {
		width: 'var(--epods--property-fit-content)',
		height: 'auto',
		borderTopRightRadius: 'var(--epods--space-inset-xs)',
		borderTopLeftRadius: 'var(--epods--space-inset-xs)',
		borderBottomRightRadius: 'var(--epods--space-inset-xs)',
		borderBottomLeftRadius: 'var(--epods--space-inset-xs)',
		boxShadow: '0px 8px 16px 0px rgba(94, 124, 143, 0.3)',
		alignItems: 'var(--epods--property-center)',
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: 'var(--epods--font-size-p)',
		// fontWeight: 'normal' as 'normal',
		// fontStretch: 'var(--epods--property-normal)',
		// fontStyle: 'var(--epods--property-normal)',
		// lineHeight: 'var(--epods--line-height-139)',
		// letterSpacing: 'var(--epods--property-normal)',
		// marginTop: '0px',
		// marginBottom: '0px',
		// marginLeft: '0px',
		// marginRight: '0px',
		margin: 0,
		paddingTop: $theme.feedback.feedbackBodyPaddingTopBottom,
		paddingBottom: $theme.feedback.feedbackBodyPaddingTopBottom,
		paddingLeft: '11px', //TODO: review this size is different between viewports
		paddingRight: '11px', //TODO: review this size is different between viewports
		...snackbarColor(kind, $theme),
	};
};

export const snackbarTextStyle = {
	// fontFamily: 'var(--epods--font-secondary)',
	// fontSize: 'max(var(--epods--font-size-p), 16px)', //TODO: remove max() when css-framework is updated
	// color: 'var(--epods--color-text-snackbar)',
	// paddingTop: '0px',
	// paddingBottom: '0px',
	// paddingLeft: '0px',
	// paddingRight: '4px',
	// overflow: 'hidden',
	// textOverflow: 'ellipsis',
	// whiteSpace: 'nowrap',
};

export const snackbarTitleStyle = {
	fontFamily: 'var(--epods--font-secondary-semibold)',
	fontSize: '18', //TODO: review this size is different between viewports
	color: 'var(--epods--color-text-snackbar)',
	marginRight: '4px',
	lineHeight: '22px', //TODO: review this size is different between viewports

	// alignSelf: 'center',
	// paddingTop: '0px',
	// paddingBottom: '0px',
	// paddingLeft: '4px',
};

export const snackbarIconStyle = {
	// TODO: review icon styles, remove background color and review the icon used
	marginRight: '4px', //TODO: review this size is different between viewports
	// paddingTop: '0px',
	// paddingBottom: '0px',
	// paddingLeft: '0px',
};

// export const staticBodyContentStyle = {
// 	display: 'flex',
// 	alignItems: 'center',
// 	backgroundColor: 'yellow',
// };

// export const staticBodyStyle = {
// 	alignItems: 'center',
// };

export const fluidBodyContentStyle = {
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'max(var(--epods--font-size-p), 16px)', //TODO: remove max() when css-framework is updated
	color: 'var(--epods--color-text-snackbar)',
	lineHeight: '24px', //TODO: review theme definition here "$theme.feedback.feedbackHeight"
	// paddingTop: '0px',
	// paddingBottom: '0px',
	// paddingLeft: '0px',
	// paddingRight: '4px',
	background: 'pink',
};

export const fluidBodyStyle: StyleObject = {
	flex: 1,
	minWidth: 0,
	maxWidth: 'calc(903px - 24px)',
	overflow: 'hidden',
	textOverflow: 'ellipsis',
	whiteSpace: 'nowrap',
};

export const snackbarBodyStyle = {
	display: 'flex',
	alignItems: 'center',
	// padding: '11px',
	// marginLeft: '11px',
};

export const snackbarLinkStyle = {
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'max(var(--epods--font-size-p), 16px)', //TODO: remove max() when css-framework is updated
	color: 'var(--epods--color-icon-info)',
	paddingLeft: '16px', //TODO: review this size is different between viewports
	paddingRight: '16px', //TODO: review this size is different between viewports
	// alignSelf: 'center',
	// ':hover': {
	// 	lineSize: 'var(--epods--line-height-breadcrumbs)',
	// 	cursor: 'var(--epods--property-pointer)',
	// 	color: 'var(--epods--color-background-btn-primary-active)',
	// 	textDecoration: 'var(--epods--property-underline)',
	// },
};

export const snackbarCloseStyle = {
	color: 'var(--epods--color-grey-950)', // new definition? neutral / brand blue (steel)
	fill: 'var(--epods--color-grey-950)', // new definition? neutral / brand blue (steel)
	width: '24px',
	height: '24px',
	// fontWeight: '400',
	// marginRight: '11px',
	// paddingTop: '0px',
	// paddingBottom: '0px',
	// paddingLeft: '0px',
	// paddingRight: '0px',
};
