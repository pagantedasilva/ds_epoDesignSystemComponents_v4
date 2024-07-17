import { RadioOverrides } from 'baseui/radio';
import * as meta from '../../meta-data.json';
import { StyleObject } from '../../Themes';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { RadioCheckmark, RadioCheckmarkInner, RadioDescription, RadioInput, RadioLabel, RadioRoot } from './styles';

export const overrides = (props: any, dataProps: any, dataAria: any): RadioOverrides => {
	const { ...rest } = props;
	return {
		Root: {
			style: ({ $theme }: any) => {
				return RadioRoot($theme) as StyleObject;
			},
			props: {
				'data-epo': `epo-radio-${meta.version}`,
				part: `epo-radio-${meta.version}`,
				className: props.className,
				...dataProps,
				...getBaseCustomProps(props),
			},
		},
		Label: {
			style: ({ $theme, $disabled }: any) => {
				return RadioLabel($theme, $disabled, props) as StyleObject;
			},
		},
		Input: {
			style: ({ $theme }: any) => {
				return RadioInput($theme, props) as StyleObject;
			},
			props: {
				id: props.id,
				...dataAria,
				...getFormCustomProps(props),
				tabIndex: props.tabIndex || 0,
			},
		},
		Description: {
			style: ({ $theme }: any) => {
				return {
					...(RadioDescription(props) as StyleObject),
				};
			},
			props: {
				'data-epo': `epo-radio-${meta.version}`,
				part: `epo-radio-${meta.version}`,
			},
		},
		RadioMarkOuter: {
			style: ({ $theme, $isFocused, $isHovered, $isActive, $disabled, $checked, $isIndeterminate }: any) => {
				return RadioCheckmark(
					$theme,
					$isFocused,
					$isHovered,
					$isActive,
					$disabled,
					$checked,
					$isIndeterminate,
					rest,
				);
			},
		},
		RadioMarkInner: {
			style: ({ $disabled, $checked }: any) => {
				return {
					...RadioCheckmarkInner(props.error || props.isError, $disabled, $checked),
				};
			},
		},
	};
};
