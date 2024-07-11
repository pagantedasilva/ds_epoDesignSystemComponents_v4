import { CheckboxOverrides } from 'baseui/checkbox';
import { CheckboxProps } from './types';

export const checkboxOverrides = (props: CheckboxProps): CheckboxOverrides => ({
	Checkmark: {
		style: ({ $isFocused, $isHovered }) => {
			return {
				margin: 0,
				padding: 0,
				boxShadow: 'var(--epods--checkbox-tickShadow)',
				...(props.checked && {
					boxShadow: '0',
				}),
				...($isHovered &&
					!props.checked && {
						boxShadow: 'var(--epods--checkbox-tickShadowHover)',
					}),
				...($isFocused && {
					boxShadow: 'var(--epods--checkbox-tickShadowFocus)',
				}),
				...((props.error || props.isError) && {
					backgroundColor: props.checked
						? 'var(--epods--checkbox-tickFillErrorSelected)'
						: 'var(--epods--checkbox-tickFillError)',
					borderWidth: props.checked
						? 'var(--epods--checkbox-tickBorderErrorWidth)'
						: 'var(--epods--checkbox-tickBorderErrorWidthUnchecked)',
					borderColor: 'var(--epods--checkbox-tickBorderError)',
					boxShadow: '0',
					...($isFocused && {
						boxShadow: 'var(--epods--checkbox-tickShadowFocusError)',
					}),
				}),
				alignSelf: 'center',
			};
		},
	},
	Label: {
		style: ({}) => ({
			display: 'flex',
			flexDirection: 'row',
		}),
	},
});
