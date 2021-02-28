import React from 'react';
import { useStyletron } from '../../Themes';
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

export const overrides = (props: any, dataAria: any, dataProps: any) => {
	const HTMLAttrs = getHTMLAttributes(props);
	const [css, theme]: any = useStyletron();
	return {
		Root: {
			style: ({ $theme }: any) => {
				return CheckboxRoot($theme, props);
			},
			props: {
				id: props.id,
				className: props.className,
				'data-epo': 'epo-checkbox',
				...HTMLAttrs.dataProps,
				...getBaseCustomProps(props),
			},
		},
		Label: {
			style: ({ $theme, $disabled }: any) => {
				return CheckboxLabel($theme, $disabled);
			},
		},
		Checkmark: {
			component: props.checkmarkIcon
				? ({ $isFocused, $disabled, $checked }: any) => {
						return (
							//TODO: find a way of using:
							// - theme.checkbox.tickIconFont
							<CheckboxCustomIcon
								isFocused={$isFocused}
								disabled={$disabled}
								className={'material-icons'}
								checkmarkIconActive={props.checkmarkIconActive}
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
					<MIcon
						icon={props.checked ? 'checked' : props.isIndeterminate ? 'remove' : null}
						size="18px"
						style={CheckboxIcon(theme)}
					/>
				),
			},
		},
		Input: {
			style: ({ $theme }: any) => {
				return CheckboxInput($theme);
			},
			props: {
				...HTMLAttrs.ariaProps,
				...getFormCustomProps(props),
				tabIndex: props.tabIndex || 0,
			},
		},
	};
};
