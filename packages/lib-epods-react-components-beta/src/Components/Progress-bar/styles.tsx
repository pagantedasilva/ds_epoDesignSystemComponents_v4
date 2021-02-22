import { marginSize } from '../../Utilities/utils/Theming';

const barLargeStyle = ($theme: any) => {
	return {
		height: '22px',
		[$theme.mediaQuery.large]: {
			height: '24px',
		},
	};
};

const barSmallStyle = ($theme: any) => {
	return {
		height: '2px',
		[$theme.mediaQuery.large]: {
			height: '3px',
		},
	};
};

const barDefaultStyle = ($theme: any) => {
	return {
		height: '4px',
		[$theme.mediaQuery.large]: {
			height: '5px',
		},
	};
};

export const barStyle = (props: any, $theme: any) => {
	let sizeBar = barDefaultStyle($theme);
	if (props.size == 'large') {
		sizeBar = barLargeStyle($theme);
	}
	if (props.size == 'small') {
		sizeBar = barSmallStyle($theme);
	}
	return {
		backgroundColor: $theme.colors.blueGrey100,
		...sizeBar,
	};
};

export const barContainerStyle = ($theme: any) => {
	return {
		...marginSize('0', '0', '7px', '0'),
		[$theme.mediaQuery.medium]: {
			marginBottom: '8px',
		},
		[$theme.mediaQuery.large]: {
			marginBottom: '9px',
		},
	};
};

export const barLabelStyle = ($theme: any) => {
	return {
		...$theme.typography.fontBaseP,
		color: $theme.colors.grey950,
	};
};

export const barProgressLargeStyle = (value: any, showLabel: boolean | undefined, $theme: any) => {
	return {
		color: $theme.colors.white,
		position: 'relative',
		':after': {
			...$theme.typography.fontBaseP,
			position: 'absolute',
			content: showLabel && value > 5 ? `"${value}%"` : '',
			right: '9px',
			lineHeight: '22px',
			[$theme.mediaQuery.large]: {
				lineHeight: '24px',
			},
		},
	};
};
