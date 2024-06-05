import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, useContext, useEffect, useState } from 'react';
import { CorporateHeaderContext } from '../..';
import { CorporateHeaderNavigationItemProps } from '../../types';
import CorporateHeaderNavigationItemView from '../../views/NavigationItemView';

const CorporateHeaderNavigationItemLvl3 = React.forwardRef(
	(props: CorporateHeaderNavigationItemProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, value } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderContext);
		const [isSelected, setIsSelected] = useState(false);

		useEffect(() => {
			setIsSelected(props === context?.selectedItemProps);
		}, [context?.selectedItemProps, props]);

		const itemClick = () => {
			context?.setSelectedItemProps(props);
		};

		return (
			<CorporateHeaderNavigationItemView
				value={value}
				isSelected={isSelected}
				hasChildren={!!children}
				onClick={itemClick}
			/>
		);
	},
);

export default CorporateHeaderNavigationItemLvl3;
