import { focusRingNoGap } from '../../Themes/base/focusRing';
import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

export const InputBaseStyle = (props: IDummyProps, _isFocused: boolean) => {
	return {
		...borderWidth('var(--epods--border-width-input)'),
		...borderColor(props.phantom ? 'transparent' : 'var(--epods--color-border)'),
		...borderRadius('var(--epods--border-radius)'),
		...borderStyle('solid'),
		':hover': {
			...borderColor('var(--epods--color-border)'),
		},
		height: 'var(--epods--input-'+(props.size ?? 'default')+'-height)',
		alignItems: 'center',
		backgroundColor: 'var(--epods--color-bg-input)',
		paddinLeft: 'var(--epods--padding-left-input)',
		paddingRight: 0,
	};
};

export const InputBaseFontStyle = ($theme: any, props: IDummyProps) => {
	return {
		maxWidth: '100%',
		minWidth: '0',
		...$theme.typography.fontBaseP,
		fontSize: props.size ? `var(--epods--input-${props.size}-font-size)` : 'var(--epods--input-default-font-size)',
		color: 'var(--epods--color-text-primary)',
	};
};

export const InputSpacing = (props: IDummyProps) => {
	return {
		paddingTop: 'var(--epods--padding-topBottom-input)',
		paddingBottom: 'var(--epods--padding-topBottom-input)',
		paddingLeft: props.iconBefore ? '0' : 'var(--epods--padding-left-input)',
	};
};

const InputContainerFocused = ($isFocused: boolean) => {
	return {
		...($isFocused ? focusRingNoGap : {}),
		...borderColor('transparent !important'),
	};
};

const InputContainerError = ($error: boolean) => {
	return {
		...borderColor($error ? 'var(--epods--input-border-error)' : 'var(--epods--input-border)'),
		backgroundColor: $error ? 'var(--epods--input-fill-error)' : 'var(--epods--color-bg-input)',
	};
};

const InputContainerWarning = ($warning: boolean) => {
	return {
		...borderColor($warning ? 'var(--epods--input-border-warning)' : 'var(--epods--input-border)'),
		backgroundColor: $warning ? 'var(--epods--input-fill-warning)' : 'var(--epods--input-fill)',
	};
};

const InputContainerPositive = ($positive: boolean) => {
	return {
		...borderColor($positive ? 'var(--epods--input-border-positive)' : 'var(--epods--input-border)'),
		backgroundColor: $positive ? 'var(--epods--input-fill-positive)' : 'var(--epods--input-fill)',
	};
};

const InputReadonlyStyles = (phantom: boolean) => {
	return {
		backgroundColor: 'var(--epods--color-bg-input-readonly)',
		...borderColor(phantom ? 'transparent' : 'var(--epods--input-border-readonly)'),
		':hover': {
			backgroundColor: 'var(--epods--color-bg-input-readonly)',
			...borderColor('var(--epods--input-border)'),
		},
	};
};

const InputDisabledStyles = () => {
	return {
		...borderColor('var(--epods--input-border-disabled)'),
		...borderWidth('var(--epods--border-width-input)'),
		backgroundColor: 'var(--epods--color-bg-input)',
		color: 'var(--epods--color-text-disabled)',
		':hover': {
			backgroundColor: 'var(--epods--color-bg-input)',
		},
	};
};

export const InputEpoCustoms = (
	$isFocused: boolean,
	$error: boolean,
	$positive: boolean,
	$warning: boolean,
	props: IDummyProps,
) => {
	const { disableFocusRing = false } = props;

	const focusCtrl = !disableFocusRing && $isFocused ? InputContainerFocused($isFocused) : {};
	const errorCtrl = $error ? InputContainerError($error) : {};
	const positiveCtrl = $positive ? InputContainerPositive($positive) : {};
	const warningCtrl = $warning ? InputContainerWarning($warning) : {};
	const readonlyCtrl = props.readOnly && !props.disabled ? InputReadonlyStyles(!!props.phantom) : {};
	const disabledCtrl = props.disabled && !props.readOnly ? InputDisabledStyles() : {};
	const readOnlyColorType =
		props.readOnly && props.disabled ? { backgroundColor: 'var(--epods--input-fill-readonly)' } : {};

	return {
		...focusCtrl,
		...errorCtrl,
		...positiveCtrl,
		...warningCtrl,
		...readonlyCtrl,
		...disabledCtrl,
		...readOnlyColorType,
	};
};

export const ForceRemoveBorders = {
	//TODO: remove !important
	maxWidth: '100%',
	boxShadow: 'none !important',
	...borderWidth('0 !important'),
};

export const InputDisabledStyle = (props: IDummyProps) => {
	if (props.disabled) {
		return {
			cursor: 'hand',
		};
	}
};

export const InputColorStyle = (props: IDummyProps) => {
	if (props.type === 'color') {
		return {
			height: 'var(--epods--padding-color-height-input)',
			paddingBottom: '0',
			paddingTop: '0',
		};
	}
};

export const IconBeforeInputStyles = () => {
	return {
		paddingLeft: '0',
		paddingRight: 'var(--epods--space-inset-xs2)', //$theme.input.inputPaddingRightIconBefore,
		alignItems: 'center',
		display: 'flex',
	};
};

export const IconAfterInputStyles = () => {
	return {
		paddingLeft: 'var(--epods--space-inset-xs) !important',
		paddingRight: 'var(--epods--space-inset-s)', //$theme.input.inputPaddingRightIconAfter,
		alignItems: 'center',
		display: 'flex',
	};
};
