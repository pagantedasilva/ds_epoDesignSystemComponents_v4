import React from 'react';
import { svgStyles } from './styles';
import { ThemeProvider } from 'baseui';
import { IIcon } from './types';
import { ICONS } from './svg';
import { Icon as SvgIcon } from './view';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export const Icon: React.FC<IIcon> = (props: IIcon) => {
	const svgOptions = svgStyles(props);

	return (
		<ThemeProvider theme={Theme}>
			{ICONS.hasOwnProperty(props.icon) && (
				//TODO: Review paddings icon + text
				<span style={svgOptions.iconStyles}>
					<SvgIcon
						for={props.for}
						icon={props.icon as keyof typeof ICONS}
						color={props.color || svgOptions.iconColor}
						size={props.size || svgOptions.iconSize}
					/>
				</span>
			)}
		</ThemeProvider>
	);
};

const _MIcon = React.forwardRef((props: any, ref: any) => {
	const { size = 'var(--epods--icon-small)', color, icon, className, ...rest } = props;
	const defaultIcon = 'material-icons';
	const cssClassName = className ? `${className} ${defaultIcon}` : defaultIcon;

	const SizesMap: { [key: string]: string } = {
		"x-small": 'var(--epods--icon-x-small)',
		"small": 'var(--epods--icon-small)',
		"medium": 'var(--epods--icon-medium)',
		"large": 'var(--epods--icon-large)',
		"x-large": 'var(--epods--icon-x-large)'
	}
	let sizeDefinition: string = props.size;
	if (['x-small', 'small', 'medium', 'large', 'x-large'].includes(props.size)) {
		sizeDefinition = SizesMap[props.size];
	}

	return (
		<i
			ref={ref}
			className={cssClassName}
			style={{
				...{
					fontSize: sizeDefinition,
					width: sizeDefinition,
					height: sizeDefinition,
					color: color,
				},
				...props.style,
			}}
			{...rest}
		>
			{props.icon}
		</i>
	);
});

export const MIcon = React.memo(_MIcon);


export const NoIcon = React.forwardRef((props: any, ref: any) => {
	const { size = 'var(--epods--icon-small)', color, ...rest } = props;

	const SizesMap: { [key: string]: string } = {
		'x-small': 'var(--epods--icon-x-small)',
		small: 'var(--epods--icon-small)',
		medium: 'var(--epods--icon-medium)',
		large: 'var(--epods--icon-large)',
		'x-large': 'var(--epods--icon-x-large)',
	};
	let sizeDefinition: string = props.size;
	if (['x-small', 'small', 'medium', 'large', 'x-large'].includes(props.size)) {
		sizeDefinition = SizesMap[props.size];
	}

	return (
		<span
			ref={ref}
			style={{
				...{
					width: sizeDefinition,
					height: sizeDefinition,
				},
				...props.style,
			}}
			{...rest}
		></span>
	);
});