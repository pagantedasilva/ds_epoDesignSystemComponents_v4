import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';

export const overrides = (props: ISmartProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Root: {
			style: ({ $theme, $size }: any) => {
				return {
					backgroundColor: $theme.avatar.background,
					width: $size ? $size : $theme.avatar.size,
					minWidth: $size ? $size : $theme.avatar.size,
					maxWidth: $size ? $size : $theme.avatar.size,
					height: $size ? $size : $theme.avatar.size,
					minHeight: $size ? $size : $theme.avatar.size,
					maxHeight: $size ? $size : $theme.avatar.size,
				};
			},
			props: {
				'data-epo': 'epo-avatar',
				className: props.className
			},
		},

		Avatar: {
			style: ({ $theme, $size, $didImageFailToLoad }: any) => {
				const bg = $didImageFailToLoad ? { backgroundColor: $theme.avatar.background } : {};
				return {
					...bg,
					width: $size ? $size : $theme.avatar.size,
					minWidth: $size ? $size : $theme.avatar.size,
					maxWidth: $size ? $size : $theme.avatar.size,
					height: $size ? $size : $theme.avatar.size,
					minHeight: $size ? $size : $theme.avatar.size,
					maxHeight: $size ? $size : $theme.avatar.size,
				};
			},
		},

		Initials: {
			props: {
				'aria-hidden': true,
			},
			style: ({ $theme }: any) => {
				return {
					fontFamily: $theme.avatar.fontFamily,
				};
			},
		},
	};
};
