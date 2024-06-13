import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, useContext, useEffect, useState } from 'react';
import { CorporateHeaderContext } from '../..';
import { CorporateHeaderNavigationItemProps } from '../../types';
import CorporateHeaderNavigationItemTabView from '../../views/NavigationItemTabView';

const CorporateHeaderNavigationItemTab = React.forwardRef(
	(props: CorporateHeaderNavigationItemProps, ref: ForwardedRef<HTMLElement>) => {
		const { originalProps } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderContext);
		const [isSelected, setIsSelected] = useState(false);

		useEffect(() => {
			if (originalProps.children) {
				setIsSelected(originalProps.value === context?.selectedLevel1Props?.value);
			} else {
				setIsSelected(originalProps.value === context?.selectedItemProps?.value);
			}
		}, [context?.selectedItemProps, context?.selectedLevel1Props, props]);

		const itemClick = () => {
			originalProps.children && context?.setSelectedLevel1Props(originalProps);
			!originalProps.children && context?.setSelectedLevel1Props([]);
			context?.setSelectedLevel2Props([]);
			context?.setSelectedItemProps(originalProps);
			context?.setIsOpened(true);
		};

		return (
			<CorporateHeaderNavigationItemTabView
				value={originalProps.value}
				isSelected={isSelected}
				hasChildren={!!originalProps.children}
				onClick={itemClick}
				notification={originalProps.notification}
			/>
		);
	},
);

export default CorporateHeaderNavigationItemTab;
