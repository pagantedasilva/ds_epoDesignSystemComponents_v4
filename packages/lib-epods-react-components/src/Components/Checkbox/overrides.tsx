import React from 'react';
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
import meta from '../../meta-data.json';

export const overrides = (props) => {
	const HTMLAttrs = getHTMLAttributes(props);
	const icon = props.checked ? 'check' : props.isIndeterminate ? 'remove' : undefined;

	return {
		Root: {
			style: () => {
				return CheckboxRoot(props);
			},
			props: {
				...getBaseCustomProps(props),
				...HTMLAttrs.dataProps,
				'data-epo': `epo-checkbox-${meta.version}`,
				part: `epo-checkbox-${meta.version}`,
				key: props.key,
			},
		},
		Label: {
			style: ({ $disabled }) => {
				return CheckboxLabel($disabled, props);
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
			style: ({ $isFocused, $isHovered, $disabled, $checked, $isIndeterminate }) => {
				return CheckboxCheckmark($isFocused, $isHovered, $disabled, $checked, $isIndeterminate, props);
			},
			props: {
				children: (
					<MIcon icon={icon} color="var(--epods--color-text-inverted)" size="small" style={CheckboxIcon()} />
				),
			},
		},
		Input: {
			style: ({ $disabled }) => {
				return CheckboxInput($disabled);
			},
			props: {
				...getFormCustomProps(props),
				...HTMLAttrs.ariaProps,
				['aria-checked']: props.checked,
				tabIndex: props.tabIndex || 0,
				name: props.name,
			},
		},
	};
};
