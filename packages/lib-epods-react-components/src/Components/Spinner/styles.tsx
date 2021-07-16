import { IDummyProps } from './types';

export const spinnerActivePath = (props: IDummyProps) => {
	return {
		fill:
			props.theme === 'warning'
				? `var(--epods--color-amber-900)`
				: props.theme === 'positive'
				? `var(--epods--color-green-900)`
				: props.theme === 'error'
				? `var(--epods--color-deeporange-900)`
				: `var(--epods--color-blue-a-700)`,
	};
};

export const spinnerTrackPath = (props: IDummyProps) => {
	return {
		opacity: 1,
		fill:
			props.theme === 'warning'
				? `var(--epods--color-amber-100)`
				: props.theme === 'positive'
				? `var(--epods--color-green-100)`
				: props.theme === 'error'
				? `var(--epods--color-deeporange-100)`
				: `var(--epods--color-grey-200)`,
	};
};

export const spinnerSvgSize = (props: IDummyProps) => {
	const presetSizes = {
		small: '2.4rem',
		medium: '3.2rem',
		large: '4rem',
	};

	return (
		props.presetSize && {
			height: presetSizes[props.presetSize],
			width: presetSizes[props.presetSize],
		}
	);
};
