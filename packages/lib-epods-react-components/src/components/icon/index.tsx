import React from 'react';
import {
	iconBaseStyle,
	tagIconStyle,
	buttonIconStyleBefore,
	buttonIconStyleAfter,
	buttonOnlyIconStyle,
	notificationIconStyle,
	dialogIconStyle,
} from './styles';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../themes/epo/index';
import { Provider as StyletronProvider } from 'styletron-react';
import { IIcon } from './types';
import { ICONS } from './svg';
import { Icon as SvgIcon } from './view';

export const EpoIcon: React.FC<IIcon> = (props: IIcon) => {
	const IconComponent = () => {
		let iconStyles;
		switch (props.for) {
			case 'tag':
				iconStyles = tagIconStyle;
				break;

			case 'buttonBefore':
				iconStyles = buttonIconStyleBefore;
				break;

			case 'buttonAfter':
				iconStyles = buttonIconStyleAfter;
				break;

			case 'onlyIconButton':
				iconStyles = buttonOnlyIconStyle;
				break;

			case 'notification':
				iconStyles = notificationIconStyle;
				break;

			case 'dialog':
				iconStyles = dialogIconStyle;
				break;

			default:
				iconStyles = iconBaseStyle;
				break;
		}

		return (
			<ThemeProvider theme={Theme}>
				{/* {newIcons.includes(props.icon) && <span className={`epo-icon-${props.icon}`} style={iconStyles}></span>}
				{!newIcons.includes(props.icon) && (
					<i className="material-icons" style={iconStyles}>
						{props.icon}
					</i>
				)} */}
				{ICONS.hasOwnProperty(props.icon) && (
					<span style={iconStyles}>
						<SvgIcon icon={props.icon as keyof typeof ICONS} color={props.color} size={props.size} />
					</span>
				)}
			</ThemeProvider>
		);
	};

	return (
		<>
			{props.engine ? (
				<StyletronProvider value={props.engine}>
					<IconComponent />
				</StyletronProvider>
			) : (
				<IconComponent />
			)}
		</>
	);
};

export const Icon = EpoIcon; //withPermissions(EpoIcon);
