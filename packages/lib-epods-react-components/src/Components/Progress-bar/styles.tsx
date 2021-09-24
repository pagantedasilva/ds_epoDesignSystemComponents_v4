import { marginSize } from '../../Utilities/utils/Theming';

const barLargeStyle = () => {
	return {
		height: 'var(--epods--progressbar-size-large-height)',
	};
};

const barSmallStyle = () => {
	return {
		//height: 'var(--epods--progressbar-size-small-height)', // TODO: small is the new default, medium desapears, (for the moment)
		height: 'var(--epods--progressbar-size-default-height)',
	};
};

const barDefaultStyle = () => {
	return {
		height: 'var(--epods--progressbar-size-default-height)',
	};
};

export const barStyle = (props: any, $theme: any) => {
	let sizeBar = barDefaultStyle();
	if (props.size === 'large') {
		sizeBar = barLargeStyle();
	}
	if (props.size === 'small') {
		sizeBar = barSmallStyle();
	}
	return {
		backgroundColor: 'var(--epods--progressbar-trackbar-bg)',
		...sizeBar,
	};
};

export const barContainerStyle = ($theme: any) => {
	return {
		...marginSize('0', '0', 'var(--epods--progressbar-margin-bottom)', '0'),
	};
};

export const barLabelStyle = ($theme: any) => {
	return {
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: 'var(--epods--progressbar-label-size)',
		lineHeight: 'var(--epods--progressbar-label-height)',
		fontWeight: 400,
		color: 'var(--epods--progressbar-label-color)',
	};
};

export const barProgressLargeStyle = (value: any, showLabel: boolean | undefined, $theme: any) => {
	return {
		color: 'var(--epods--progressbar-large-label-color)',
		position: 'relative',
		':after': {
			fontFamily: 'var(--epods--font-secondary)',
			fontSize: 'var(--epods--progressbar-label-size)',
			position: 'absolute',
			content: showLabel && value > 5 ? `"${value}%"` : '',
			right: '0.9rem',
			lineHeight: 'var(--epods--progressbar-size-large-height)',
		},
	};
};
