import { ThemeColors } from '../theme-colors';

// Used in Feedback
export const Feedback = {
	toastInfoBackground: 'var(--epods--color-signal-info)',
	toastPositiveBackground: 'var(--epods--color-signal-success)',
	toastWarningBackground: 'var(--epods--color-signal-warning)',
	toastNegativeBackground: 'var(--epods--color-signal-error)',
	toastText: ThemeColors.black,
};

export const CustomFeedback = {
	borderColorInfo: 'var(--epods--color-signal-info-stroke)',
	borderColorNegative: 'var(--epods--color-signal-error-stroke)',
	borderColorWarning: 'var(--epods--color-signal-warning-stroke)',
	borderColorPositive: 'var(--epods--color-signal-success-stroke)',
	feedbackHeight: 'var(--epods--feedback-height)',
	feedbackBodyPaddingTopBottom: 'var(--epods--feedback-body-padding-topBottom)',
	feedbackBodyPaddingRightLeft: 'var(--epods--feedback-body-padding-rightLeft)',
	feedbackIconsMargin: 'var(--epods--feedback-icons-margin)',
};
