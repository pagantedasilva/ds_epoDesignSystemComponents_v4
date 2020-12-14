import { ThemeColors } from '../theme-colors';

// Used in Input, Textarea, (maybe datepicker)
export const Input = {
	inputBorder: 'var(--epods--color-bluegrey-100)',
	inputFill: ThemeColors.white,
	inputFillError: 'var(--epods--color-deeporange-50)',
	inputFillDisabled: ThemeColors.white,
	inputFillActive: ThemeColors.white,
	inputFillPositive: 'var(--epods--color-lightgreen-50)',
	inputTextDisabled: 'var(--epods--color-grey-950)',
	inputBorderError: 'var(--epods--color-deeporange-700)',
	inputBorderPositive: 'var(--epods--color-lightgreen-700)',
	inputEnhancerFill: '#EEEEEE', // TODO: dont know what it is
	inputEnhancerFillDisabled: '#EEEEEE', // TODO: dont know what it is
	inputEnhancerTextDisabled: '#AFAFAF', // TODO: dont know what it is
	inputPlaceholder: 'var(--epods--color-grey-950)',
	inputPlaceholderDisabled: 'var(--epods--color-grey-950)',
};

export const CustomInput = {};

export const CustomTextareaColors = {
	textareaTextColor: 'var(--epods--textarea-text-color)',
	textareaPlaceholderColor: 'var(--epods--textarea-placeholder-color)',
};

export const CustomTextarea = {
	inputBorderWidth: 'var(--epods--border-width-input)',
	inputFocusWidth: 'var(--epods--focus-width-input)',
	textSize: 'var(--epods--textarea-text-size)',
	textHeight: 'var(--epods--textarea-text-height)',
	paddingTop: 'var(--epods--textarea-padding-top)',
	paddingBottom: 'var(--epods--textarea-padding-bottom)',
	paddingRight: 'var(--epods--textarea-padding-right)',
	paddingLeft: 'var(--epods--textarea-padding-left)',
};
