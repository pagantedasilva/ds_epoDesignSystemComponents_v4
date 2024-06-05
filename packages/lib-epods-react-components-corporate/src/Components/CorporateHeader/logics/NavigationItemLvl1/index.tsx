import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, useContext } from 'react';
import { CorporateHeaderStandardProps, NavigationItemProps, CorporateHeaderNavigationItemProps } from '../../types';
import { CorporateHeaderContext } from '../..';

const CorporateHeaderNavigationItemLvl1 = React.forwardRef(
	(props: CorporateHeaderNavigationItemProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, value } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderContext);

		const level1ItemClick = () => {
			console.log(props);
			context?.setSelectedLevel1Props(props);
			context?.setSelectedLevel2Props({});
		};

		return <div onClick={level1ItemClick}>{value}</div>;
	},
);

export default CorporateHeaderNavigationItemLvl1;
