import React, { ReactNode } from "react";

import { TooltipDoc as Tooltip } from "../Tooltip/storybook/TooltipDoc";
import { MIcon } from '../Icon';
import { IDummyProps } from './types';

import './styles.scss';
import { getHTMLAttributes } from "../../Utilities/utils/Funtions/data-aria-attrs";
import { getBaseCustomProps } from "../../Utilities/types/SharedProps";
import { useStyletron } from "../../Themes";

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

	return <MIcon aria-label="Global menu" icon="apps" className={cssClass} onClick={(event: MouseEvent) => onClick(event)}/>
}

export const View = (props: IDummyProps) => {
	const {icon, appName, hasDrawerMenu, menuClass, onClickDrawerMenu, leftSide, rightSide, zIndex, backgroundColor} = props;
	const HTMLAttrs = getHTMLAttributes(props);
	const [css]: any = useStyletron();

	const restProps = {
		...HTMLAttrs.dataProps,
		...HTMLAttrs.ariaProps,
		...getBaseCustomProps(props),
		id: props.id,
	}

	return <div data-epo="epo-header" className={css({position: 'relative', zIndex, backgroundColor})}>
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
