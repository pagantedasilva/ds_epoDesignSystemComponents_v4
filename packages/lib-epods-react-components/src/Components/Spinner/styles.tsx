import { IDummyProps } from './types';

export const spinnerActivePathKind = (props: IDummyProps) => {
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

export const spinnerTrackPathKind = (props: IDummyProps) => {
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
