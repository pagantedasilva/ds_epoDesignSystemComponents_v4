import { borderRadius, borderWidth, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';
import { ColorPalette } from '../../Themes/base/colorPalette';

export const tagDefaultStyles = (props: IDummyProps, $disabled: any) => {
	console.log('');
	const _bg = $disabled ? { backgroundColor: ColorPalette.grey100 } : {};
	return {
		...borderRadius('var(--epods--border-radius-tag)'),
		height: '24px',
		..._bg,
	};
};

export const tagOutlinedStyles = {
	...borderWidth('1px'),
};

export const tagActionStyles = (props: IDummyProps, $variant: string) => {
	return {
		width: '32px',
		height: '24px',
		display: 'flex',
		justifyContent: 'center',
		...paddingSize('0', '6px', '0', '2px'),
		borderLeft: $variant === 'outlined' ? '1px solid' : '',
		borderColor: props.color,
		':hover': {
			backgroundColor: props.actionHoverColor,
		},
	};
};

export const tagTextStyles = (props: IDummyProps, $disabled: boolean) => {
	console.log(props.textColor);
	const _color = $disabled ? { color: ColorPalette.blueGrey200 } : { color: props.textColor };
	return {
		lineHeight: '24px',
		fontSize: '18px',
		..._color,
	};
};
