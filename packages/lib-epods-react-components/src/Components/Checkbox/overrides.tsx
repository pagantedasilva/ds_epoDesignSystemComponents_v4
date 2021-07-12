import React from 'react';
import { useStyletron } from '../../Themes';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { MIcon } from '../Icon';
import {
	CheckboxCheckmark,
	CheckboxCustomIcon,
	CheckboxIcon,
	CheckboxInput,
	CheckboxLabel,
	CheckboxRoot,
} from './styles';
import CheckIcon from '@material-ui/icons/Check';
import RemoveIcon from '@material-ui/icons/Remove';
import * as meta from '../../meta-data.json';

export const overrides = (props: any, dataAria: any, dataProps: any, theme: typeof Theme) => {
	const HTMLAttrs = getHTMLAttributes(props);
	const {
		checkmarkIcon,
		checkmarkIconActive,
		autoFocus,
		inputRef,
		labelPlacement,
		isFocused,
		isIndeterminate,
		children,
		error,
		positive,
		...rest
	} = HTMLAttrs.rest;
	return {
		Root: {
			style: ({ $theme }: any) => {
				return CheckboxRoot($theme, props);
			},
			props: {
				...getBaseCustomProps(props),
				...HTMLAttrs.dataProps,
				className: props.className,
				'data-epo': `epo-checkbox-${meta.version}`,
				part: `epo-checkbox-${meta.version}`,
				key: props.key,
			},
		},
		Label: {
			style: ({ $theme, $disabled }: any) => {
				return CheckboxLabel($theme, $disabled, props);
			},
		},
		Checkmark: {
			component: props.checkmarkIcon
				? ({ $isFocused, $disabled, $checked }: any) => {
						return (
							//TODO: find a way of using:
							// - theme.checkbox.tickIconFont
							<CheckboxCustomIcon
								isfocused={$isFocused.toString()}
								disabled={$disabled}
								className={'material-icons'}
								checkmarkiconactive={props.checkmarkIconActive}
								checked={$checked}
							>
								{props.checkmarkIcon}
							</CheckboxCustomIcon>
						);
				  }
				: undefined,
			style: ({ $theme, $isFocused, $isHovered, $isActive, $disabled, $checked, $isIndeterminate }: any) => {
				return CheckboxCheckmark(
					$theme,
					$isFocused,
					$isHovered,
					$isActive,
					$disabled,
					$checked,
					$isIndeterminate,
					props,
				);
			},
			props: {
				children: (
					<>
						{props.checked && <CheckIcon style={{ ...CheckboxIcon(theme) }} />}
						{!props.checked && props.isIndeterminate && <RemoveIcon style={{ ...CheckboxIcon(theme) }} />}
					</>
				),
			},
		},
		Input: {
			style: ({ $theme }: any) => {
				return CheckboxInput($theme);
			},
			props: {
				...getFormCustomProps(props),
				...HTMLAttrs.ariaProps,
				...rest,
				tabIndex: props.tabIndex || 0,
				name: props.name,
			},
		},
	};
};
