import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, useContext, useEffect, useState } from 'react';
import { CorporateHeaderContext } from '../..';
import { CorporateHeaderNavigationItemProps } from '../../types';
import CorporateHeaderNavigationItemView from '../../views/NavigationItemView';

const CorporateHeaderNavigationItemLvl1 = React.forwardRef(
	(props: CorporateHeaderNavigationItemProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, value, notification, onClick } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderContext);
		const [isSelected, setIsSelected] = useState(false);

		useEffect(() => {
			if (children) {
				setIsSelected(value === context?.selectedLevel1Props?.value);
			} else {
				setIsSelected(props === context?.selectedItemProps);
			}
		}, [context?.selectedItemProps, context?.selectedLevel1Props, props]);

		const itemClick = () => {
			children && context?.setSelectedLevel1Props(props);
			!children && context?.setSelectedLevel1Props([]);
			context?.setSelectedLevel2Props([]);
			context?.setSelectedItemProps(props);
		};

		return (
			<CorporateHeaderNavigationItemView
				value={value}
				isSelected={isSelected}
				hasChildren={!!children}
				onClick={() => {
					itemClick();
					onClick?.();
				}}
				notification={notification}
			/>
		);
	},
);

export default CorporateHeaderNavigationItemLvl1;
