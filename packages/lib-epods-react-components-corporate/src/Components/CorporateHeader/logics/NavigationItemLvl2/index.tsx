import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, useContext } from 'react';
import { CorporateHeaderStandardProps, NavigationItemProps } from '../../types';
import { CorporateHeaderContext } from '../..';

type CorporateHeaderNavigationItemProps = CorporateHeaderStandardProps & NavigationItemProps;

const CorporateHeaderNavigationItemLvl2 = React.forwardRef(
	(props: CorporateHeaderNavigationItemProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, value } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderContext);

		return <div onClick={() => context?.setLevel3Items(children)}>{value}</div>;
	},
);

export default CorporateHeaderNavigationItemLvl2;
