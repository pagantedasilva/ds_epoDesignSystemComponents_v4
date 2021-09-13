import { KIND } from './';
import { borderColor, borderRadius, borderWidth, paddingSize } from '../../Utilities/utils/Theming';

export const notificationColor = (kind: KIND[keyof KIND] | undefined, $theme: any) => {
	if (kind === 'positive') {
		return {
			backgroundColor: $theme.notification.notificationPositiveBackground,
			...borderColor($theme.notification.borderColorPositive),
			color: $theme.notificationPositiveText,
		};
	} else if (kind === 'warning') {
		return {
			backgroundColor: $theme.notification.notificationWarningBackground,
			...borderColor($theme.notification.borderColorWarning),
			color: $theme.notificationWarningText,
		};
	} else if (kind === 'negative') {
		return {
			backgroundColor: $theme.notification.notificationNegativeBackground,
			...borderColor($theme.notification.borderColorNegative),
			color: $theme.notificationNegativeText,
		};
	} else if (kind === 'neutral') {
		return {
			backgroundColor: $theme.notification.notificationNeutralBackground,
			...borderColor($theme.notification.borderColorNeutral),
			color: $theme.notificationNeutralText,
		};
	} else {
		return {
			backgroundColor: $theme.notification.notificationInfoBackground,
			...borderColor($theme.notification.borderColorInfo),
			color: $theme.notificationInfoText,
		};
	}
};

export const notificationBaseStyle = (kind: KIND[keyof KIND] | undefined, $theme: any) => {
	return {
		width: 'fit-content',
		maxWidth: '37.5rem',
		fontFamily: 'var(--epods--font-secondary-semibold)',
		fontSize: 'var(--epods--font-size-p)',
		lineHeight: 'var(--epods--feedback-staticText-line-height)',
		zIndex: 'var(--epods--zindex-notification)' as any,
		...borderWidth('0.1rem'),
		borderStyle: 'solid',
		...borderRadius('var(--epods--space-inset-xs)'),

		//TODO: change rgba colors for color palette variables
		boxShadow: '0rem 0.8rem 1.6rem 0rem rgba(94, 124, 143, 0.3)',
		...paddingSize(
			$theme.notification.notificationBodyPaddingTopBottom,
			$theme.notification.notificationBodyPaddingRight,
			$theme.notification.notificationBodyPaddingTopBottom,
			$theme.notification.notificationBodyPaddingLeft,
		),
		...notificationColor(kind, $theme),
		//TODO: Update media queries and use the corresponding breakpoint css-variable
		'@media screen and (min-width: $epo-desktop-2017-xxl)': {
			// TODO: not working $theme.mediaQuery.large
			maxWidth: '40rem',
		},
	};
};

export const notificationTextStyle = {
	color: 'var(--epods--color-text-primary)',
};

export const notificationActionStyle = {
	marginTop: 'var(--epods--notification-action-margin-top)',
	display: 'flex',
	alignItems: 'center',
};

export const notificationExternalLinkStyle = {
	marginRight: 'var(--epods--notification-action-margin-between) !important',
};

export const notificationCloseStyle = {
	color: 'var(--epods--color-text-primary)',
	fill: 'var(--epods--color-text-primary)',
	width: '2.4rem',
	height: '2.4rem',
	alignSelf: 'flex-start',
	marginLeft: 'var(--epods--notification-close-margin-left)',
	cursor: 'pointer',
};
