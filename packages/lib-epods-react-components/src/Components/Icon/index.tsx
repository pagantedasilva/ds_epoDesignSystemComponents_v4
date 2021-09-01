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
	const { size, color, icon, className, ...rest } = props;
	const defaultIcon = 'material-icons';
	const cssClassName = className ? `${className} ${defaultIcon}` : defaultIcon;

	return (
		<i
			ref={ref}
			className={cssClassName}
			style={{
				...{
					fontSize: size,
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

// export const MIcon = _MIcon
export const MIcon = React.memo(_MIcon);