import React from 'react';
import { focusRing } from '../../Themes/base/focusRing';
import {
	InputEpoCustoms,
	InputBaseFontStyle,
	InputBaseStyle,
	IconBeforeInputStyles,
	InputDisabledStyle,
	ForceRemoveBorders,
	IconAfterInputStyles,
	InputSpacing,
	InputColorStyle,
} from '../Input/styles';
import { IDummyProps } from '../Input/types';

// import { CloseIcon } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';
import { useStyletron } from '../../Themes';
import { MIcon } from '../Icon';

export const CloseIcon = ({ style = {}, role = 'button', tabIndex = 0, ...args }: any) => {
	const [css]: any = useStyletron();
	return (
		<MIcon
			{...args}
			icon="close"
			size="1.8rem"
			role={role}
			tabIndex={tabIndex}
			className={css({
				cursor: 'pointer',
				':focus': focusRing,
				color: 'var(--epods--color-text-primary)',
				...style,
			})}
		/>
	);
};

export const overridesInput = (props: IDummyProps, dataProps: any, dataAria: any, noDataAriaProps: any) => {
	const { clearOnEscape, autoComplete, autoFocus, inputRef, className, ...rest } = noDataAriaProps;
	delete rest['root-props'];
	delete rest['input-props'];

	return {
		Root: {
			style: ({ $theme, $isFocused, $error, $positive }: any) => {
				return {
					...InputBaseFontStyle($theme, props),
					...InputBaseStyle($theme, props, $isFocused),
					...InputEpoCustoms($theme, $isFocused, $error, $positive, false, props),
				};
			},
			props: {
				'data-epo': `epo-input-${meta.version}`,
				part: `epo-input-${meta.version}`,
			},
		},
		InputContainer: {
			style: ({ $theme }: any) => {
				return {
					...ForceRemoveBorders,
					backgroundColor: 'transparent',
				};
			},
		},
		Input: {
			style: ({ $theme }: any) => {
				return {
					...InputBaseFontStyle($theme, props),
					...InputSpacing($theme, props),
					...InputDisabledStyle($theme, props),
					...InputColorStyle($theme, props),
					backgroundColor: 'transparent',
					color: 'var(--epods--color-text-primary)',
				};
			},
		},
		ClearIcon: {
			component: ({
				$isFocused,
				$isFocusVisible,
				$disabled,
				$size,
				$error,
				$positive,
				$required,
				$adjoined,
				...args
			}: any) => <CloseIcon {...args} />,
		},
		MaskToggleButton: {
			style: () => {
				return {
					':focus': focusRing,
				};
			},
		},
		ClearIconContainer: {
			style: () => {
				return {
					paddingRight: props.iconAfter ? '0' : '1.2rem', // Trick to hide the original icon
				};
			},
		},
		EndEnhancer: {
			style: ({ $theme }: any) => {
				return {
					...IconAfterInputStyles($theme),
					backgroundColor: 'transparent',
				};
			},
		},
		StartEnhancer: {
			style: ({ $theme }: any) => {
				return {
					//...inputBackStyle,
					...IconBeforeInputStyles($theme),
					backgroundColor: 'transparent',
				};
			},
		},
	};
};
