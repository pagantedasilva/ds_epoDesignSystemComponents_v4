import React from 'react';
import { sizes, colors } from './styles';
import { IIcon } from './types';
import { useStyletron } from 'styletron-react';


export const _MIcon = React.forwardRef((props: Omit<IIcon, 'css'>, ref: any) => {
	const { size = 'small', color = 'inherit', icon, className, ...rest } = props;
	const [css] = useStyletron();

	const isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
	const sizeDefinition = isPresetSize ? sizes[size] : size;

	const isPresetColor = ['validated', 'error', 'warning', 'information'].includes(color);
	const colorDefinition = isPresetColor ? colors[color] : color;

	return (
		<i
			ref={ref}
			aria-hidden="false"
			className={`${className} ${css({
				fontSize: sizeDefinition,
				width: sizeDefinition,
				height: sizeDefinition,
				MinWidth: sizeDefinition,
				MinHeight: sizeDefinition,
				MaxWidth: sizeDefinition,
				MaxHeight: sizeDefinition,
				boxSizing: 'content-box',
				color: colorDefinition,
				display: "inline-block"
			})} epo-icons icon-${icon}`}
			{...rest}
		/>
	);
});

export const MIcon = React.memo(_MIcon);

export const NoIcon = React.forwardRef((props: any, ref: any) => {
	const { size = 'small', color, style, className, ...rest } = props;
	const [css] = useStyletron();

	const isPresetSize = ['x-small', 'small', 'medium', 'large', 'x-large'].includes(size);
	const sizeDefinition = isPresetSize ? sizes[size] : size;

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
