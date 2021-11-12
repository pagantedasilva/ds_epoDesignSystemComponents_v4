import React from 'react';
import { svgStyles, sizes, colors } from './styles';
import { ThemeProvider } from 'baseui';
import { IIcon } from './types';
import { ICONS } from './svg';
import { Icon as SvgIcon } from './view';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { useStyletron } from '../../Themes';

import { Client as Styletron } from 'styletron-engine-atomic';
import { Provider as StyletronProvider } from 'styletron-react';
import { BaseProvider } from '../../Themes';

export const TestMIcon = (props: any) => {
	const engine = new Styletron({ prefix: 'root-' });

	return (
		<StyletronProvider value={engine}>
			<BaseProvider theme={Theme}>
				<MIcon {...props} />
			</BaseProvider>
		</StyletronProvider>
	);
};

// to be removed ? - not yet. Sidebar legacy uses it
export const Icon: React.FC<IIcon> = (props: IIcon) => {
	const svgOptions = svgStyles(props);

	return (
		<ThemeProvider theme={Theme}>
			{props.icon && ICONS.hasOwnProperty(props.icon) && (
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

// const _MIcon = React.forwardRef((props: any, ref: any) => {
// 	const { size = 'small', color, icon, className, ...rest } = props;
// 	const defaultIcon = 'material-icons';
// 	const cssClassName = className ? `${className} ${defaultIcon}` : defaultIcon;

// 	const isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
// 	const sizeDefinition = isPresetSize ? sizes[size] : size;

// 	const isPresetColor = ['validated', 'error', 'warning', 'large'].includes(color);
// 	const colorDefinition = isPresetColor ? colors[color] : color;

// 	return (
// 		<i
// 			ref={ref}
// 			className={cssClassName}
// 			style={{
// 				...{
// 					fontSize: sizeDefinition,
// 					width: sizeDefinition,
// 					height: sizeDefinition,
// 					MinWidth: sizeDefinition,
// 					MinHeight: sizeDefinition,
// 					MaxWidth: sizeDefinition,
// 					MaxHeight: sizeDefinition,
// 					boxSizing: 'content-box',
// 					color: colorDefinition,
// 				},
// 				...props.style,
// 			}}
// 			{...rest}
// 		>
// 			{props.icon}
// 		</i>
// 	);
// });

export const _MIcon = React.forwardRef((props: IIcon, ref: any) => {
	const { size = 'small', color = 'inherit', icon, className, ...rest } = props;

	const defaultIcon = `epo-icons icon-${icon}`;
	const cssClassName = className ? `${className} epo-icons icon-${icon}` : defaultIcon;

	const isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
	const sizeDefinition = isPresetSize ? sizes[size] : size;

	const isPresetColor = ['validated', 'error', 'warning', 'information'].includes(color);
	const colorDefinition = isPresetColor ? colors[color] : color;

	return (
		<i
			ref={ref}
			className={cssClassName}
			style={{
				...{
					fontSize: sizeDefinition,
					width: sizeDefinition,
					height: sizeDefinition,
					MinWidth: sizeDefinition,
					MinHeight: sizeDefinition,
					MaxWidth: sizeDefinition,
					MaxHeight: sizeDefinition,
					boxSizing: 'content-box',
					color: colorDefinition,
				},
				...props.style,
			}}
			{...rest}
		/>
	);
});

export const MIcon = React.memo(_MIcon);

export const NoIcon = React.forwardRef((props: any, ref: any) => {
	const { size = '1.8rem', color, style, className, ...rest } = props;
	const [css] = useStyletron();

	const SizesMap: { [key: string]: string } = {
		'x-small': 'var(--epods--icon-x-small)',
		small: 'var(--epods--icon-small)',
		medium: 'var(--epods--icon-medium)',
		large: 'var(--epods--icon-large)',
		'x-large': 'var(--epods--icon-x-large)',
	};
	let sizeDefinition: string = size;
	if (['x-small', 'small', 'medium', 'large', 'x-large'].indexOf(props.size) >= 0) {
		sizeDefinition = SizesMap[props.size];
	}

	return (
		<span
			ref={ref}
			aria-hidden="true"
			className={`${className} ${css({
				...{
					width: sizeDefinition,
					height: sizeDefinition,
					MinWidth: sizeDefinition,
					MinHeight: sizeDefinition,
					MaxWidth: sizeDefinition,
					MaxHeight: sizeDefinition,
					boxSizing: 'content-box',
				},
				...style,
			})}`}
			{...rest}
		></span>
	);
});
