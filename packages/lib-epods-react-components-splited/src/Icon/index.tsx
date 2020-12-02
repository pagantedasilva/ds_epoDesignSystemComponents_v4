import React from 'react';
import { svgStyles } from './styles';
import { ThemeProvider } from 'baseui';
import { Theme } from '../themes/epo/index';
import { IIcon } from './types';
import { ICONS } from './svg';
import { Icon as SvgIcon } from './view';
import { withStyletron } from '../hoc/withStyletron';
import { withPermissions } from '../hoc/withPermissions';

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
export const StIcon = withStyletron(Icon);
