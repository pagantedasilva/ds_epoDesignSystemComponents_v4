import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, useContext } from 'react';
import { CorporateHeaderStandardProps, NavigationItemProps } from '../../types';
import { CorporateHeaderContext } from '../..';

type CorporateHeaderNavigationItemProps = CorporateHeaderStandardProps & NavigationItemProps;

const CorporateHeaderNavigationItemLvl1 = React.forwardRef(
	(props: CorporateHeaderNavigationItemProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, value } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderContext);

		const level1ItemClick = () => {
			console.log('ese');
			context?.setLevel2Items(children);
			context?.setLevel3Items([]);
		};

		return <div onClick={level1ItemClick}>{value}</div>;
	},
);

export default CorporateHeaderNavigationItemLvl1;
