import React from 'react';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../Themes/epo';
import { IIcon } from './types';
import { ICONS } from './svg';
import { Icon as SvgIcon } from './view';
import { svgStyles } from './styles';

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
