import React from 'react';
import { useStyletron } from '../../Themes';
import { focusRing } from '../../Themes/base/focusRing';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { MIcon } from '../Icon';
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
import ClearIcon from '@material-ui/icons/Clear';
import * as meta from '../../meta-data.json';

const CloseIcon = ({ style, ...args }: any) => {
	const [css, theme]: any = useStyletron();
	return (
		<ClearIcon
			{...args}
			role="button"
			tabIndex={0}
			style={{
				fontSize: '1.6rem',
				cursor: 'pointer',
				':focus': focusRing,
				width: '2.0rem',
				height: '2.0rem',
			}}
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
					...InputBaseFontStyle($theme),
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
					...InputBaseFontStyle($theme),
					...InputSpacing($theme, props),
					...InputDisabledStyle($theme, props),
					...InputColorStyle($theme, props),
					backgroundColor: 'transparent',
					color: 'var(--epods--color-text-primary)',
				};
			},
		},
		ClearIcon: {
			// style: () => {
			// 	return {
			// 		fill: 'var(--epods--color-grey-950)',
			// 		position: 'relative',
			// 		zIndex: 2,
			// 		paddingRight: '1.8rem', // Trick to hide the original icon
			// 		':focus': focusRing,
			// 	};
			// },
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
					// ':before': {
					// 	content: "'close' !important",
					// 	fontFamily: 'Material Icons',
					// 	display: 'block',
					// 	position: 'absolute',
					// 	zIndex: 1,
					// 	color: '#5E7C8F',
					// 	fontSize: '1.8rem',
					// },
				};
			},
		},
		EndEnhancer: {
			style: ({ $theme }: any) => {
				return {
					//...inputBackStyle,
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
