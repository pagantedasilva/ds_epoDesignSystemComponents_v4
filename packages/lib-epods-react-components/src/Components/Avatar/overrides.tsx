import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import * as meta from '../../meta-data.json';

export const overrides = (props: ISmartProps) => {
	const HTMLAttrs = getHTMLAttributes(props);
	return {
		Root: {
			style: ({ $theme, $size }: any) => {
				return {
					backgroundColor: $theme.avatar.background,
					width: $size ? $size : $theme.avatar.size,
					height: $size ? $size : $theme.avatar.size,
				};
			},
			props: {
				'data-epo': `epo-avatar-${meta.version}`,
				part: `epo-avatar-${meta.version}`,
				...props
			},
		},

		Avatar: {
			style: ({ $theme, $size, $didImageFailToLoad }: any) => {
				const bg = $didImageFailToLoad ? { backgroundColor: $theme.avatar.background } : {};
				return {
					...bg,
					width: $size ? $size : $theme.avatar.size,
					height: $size ? $size : $theme.avatar.size,
				};
			},
		},

		Initials: {
			style: ({ $theme }: any) => {
				return {
					fontFamily: $theme.avatar.fontFamily,
					color: 'var(--epods--color-text-inverted)',
				};
			},
		},
	};
};
