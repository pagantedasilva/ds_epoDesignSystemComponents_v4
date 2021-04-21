import React, { ReactNode } from "react";

import { MIcon } from '../Icon';
import { IDummyProps } from './types';


import './styles.scss';

const IconApp = ({icon, iconClass}: {icon?: ReactNode, iconClass?: string}) => {
	return <div className={iconClass}>{icon}</div>
}

const AppName = ({name, appNameClass}:{name?: string, appNameClass?: string}) => {
	const cssClass = appNameClass ? `appName ${appNameClass}`: 'appName';

	return <p className={cssClass}>{name}</p>
}

const MenuDrawer = ({className, onClickDrawer}:{className: string | undefined, onClickDrawer?: (event: MouseEvent) => void }) => {
	const cssClass = className ? `menu ${className}`: 'menu';

	const onClick = (event: MouseEvent) => {
		if (onClickDrawer) {
			onClickDrawer(event);
		}
	}

	return <MIcon icon="apps" className={cssClass} onClick={(event: MouseEvent) => onClick(event)}/>
}

export const View = (props: IDummyProps) => {
	const {icon, appName, hasDrawerMenu, menuClass, onClickDrawerMenu, leftSide, rightSide} = props;

	return <div>
		<div className="header">
			<div className="left">
				{icon && <IconApp {...props} />}
				{hasDrawerMenu && <MenuDrawer className={menuClass} onClickDrawer={onClickDrawerMenu}/>}
				{appName && <AppName name={appName} />}
				{leftSide}
			</div>
			<div className="right">
				{rightSide}
			</div>
		</div>
		{props.children}
	</div>
};
