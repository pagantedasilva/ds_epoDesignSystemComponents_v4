import React from 'react';
import { svgStyles } from './styles';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../Themes/epo/index';
import { IIcon } from './types';
import { ICONS } from './svg';
import { Icon as SvgIcon } from './view';
import { withPermissions } from '../../Utilities/hoc/withPermissions';

export const EpoIcon: React.FC<IIcon> = (props: IIcon) => {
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

export const PIcon = withPermissions(EpoIcon);
export const Icon = PIcon; // withTooltip(PIcon); // Circular dependencies are returning errors in this new architecture

