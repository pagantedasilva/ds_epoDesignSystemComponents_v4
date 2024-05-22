import { ISmartProps } from './types';
import * as meta from '../../meta-data.json';

export const overrides = (props: ISmartProps) => {
	const { overrides, size = 'default', ...rest } = props;
	return {
		Root: {
			style: () => {
				return {
					backgroundColor: 'var(--epods--avatar-background)',
					fontFamily: 'var(--epods--font-base)',
					width: 'var(--epods--avartar-'+size+'-size)',
					minWidth: 'var(--epods--avartar-'+size+'-size)',
					maxWidth: 'var(--epods--avartar-'+size+'-size)',
					height: 'var(--epods--avartar-'+size+'-size)',
					minHeight: 'var(--epods--avartar-'+size+'-size)',
					maxHeight: 'var(--epods--avartar-'+size+'-size)',
				};
			},
			props: {
				'data-epo': `epo-avatar-${meta.version}`,
				part: `epo-avatar-${meta.version}`,
				...rest
			},
		},

		Avatar: {
			style: ({ $didImageFailToLoad }: any) => {
				const bg = $didImageFailToLoad ? { backgroundColor: 'var(--epods--avatar-background)' } : {};
				return {
					...bg,
					width: 'var(--epods--avartar-'+size+'-size)',
					minWidth: 'var(--epods--avartar-'+size+'-size)',
					maxWidth: 'var(--epods--avartar-'+size+'-size)',
					height: 'var(--epods--avartar-'+size+'-size)',
					minHeight: 'var(--epods--avartar-'+size+'-size)',
					maxHeight: 'var(--epods--avartar-'+size+'-size)',
				};
			},
		},

		Initials: {
			props: {
				'aria-hidden': true,
			},
			style: () => {
				return {
					fontFamily: 'var(--epods--font-base)',
					fontSize: 'var(--epods--avartar-'+size+'-font-size)',
					color: 'var(--epods--color-text-inverted)',
				};
			},
		},
	};
};
