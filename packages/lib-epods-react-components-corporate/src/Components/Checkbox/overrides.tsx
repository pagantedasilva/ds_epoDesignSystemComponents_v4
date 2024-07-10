import { CheckboxOverrides } from 'baseui/checkbox';

export const checkboxOverrides: CheckboxOverrides = {
	Checkmark: {
		style: ({ $checked, $isHovered }) => ({
			margin: 0,
			padding: 0,
			border: 0,
			boxShadow: '0',
			...(!$checked && {
				backgroundColor: $isHovered
					? 'var(--epods--checkbox-tickFillHover)'
					: 'var(--epods--checkbox-tickFill)',
			}),
			alignSelf: 'center',
		}),
	},
	Label: {
		style: ({}) => ({
			display: 'flex',
			flexDirection: 'row',
		}),
	},
};
