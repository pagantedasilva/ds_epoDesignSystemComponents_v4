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

/* export const MIcon = React.forwardRef((props: any, ref: any) => {
	const { size, color, icon, className, ...rest } = props;
	return (
		<i
			ref={ref}
			className={props.className + ' material-icons'}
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
}); */

export const MIcon = React.forwardRef((props: any, ref: any) => {
	const { size, color, icon, className, ...rest } = props;
	return (
		<i
			ref={ref}
			className={`${props.className} epo-icons icon-${props.icon}`}
			style={{
				...{
					fontSize: size,
					color: color,
					maxWidth: size,
					minWidth: size,
					maxHeight: size,
					minHeight: size,
				},
				...props.style,
			}}
			{...rest}
		/>
	);
});

/* export const MaterialIcon = React.forwardRef((props: any, ref: any) => {
	const { size, color, icon, className, ...rest } = props;
	const toCamel = (s:string) => {
		return s.replace(/([-_][a-z])/ig, ($1: any) => {
		  return $1.toUpperCase()
			.replace('-', '')
			.replace('_', '');
		});
	  };
	const Comp = React.lazy(() => import(
		/* webpackChunkName: "my-chunk-name" * /
		/* webpackMode: "lazy" * /
		`@material-ui/icons/${toCamel(icon)}`
	  ).then(comp => comp));

	  return (<Comp />)
	});
 */
