import { ISmartProps } from './types';
import meta from '../../meta-data.json';
import { AvatarRootStyle, AvatarStyle, InitialsAvatarStyle } from './styles';

export const overrides = (props: ISmartProps) => {
	const { overrides, ...rest } = props;
	return {
		Root: {
			style: () => AvatarRootStyle(props),
			props: {
				'data-epo': `epo-avatar-${meta.version}`,
				part: `epo-avatar-${meta.version}`,
				...rest,
			},
		},

		Avatar: {
			style: ({ $didImageFailToLoad }) => AvatarStyle($didImageFailToLoad, props),
		},

		Initials: {
			props: {
				'aria-hidden': true,
			},
			style: ({ $theme }) => InitialsAvatarStyle($theme),
		},
	};
};
