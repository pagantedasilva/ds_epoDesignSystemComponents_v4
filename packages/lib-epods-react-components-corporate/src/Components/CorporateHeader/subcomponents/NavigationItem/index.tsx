import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef } from 'react';
import { CorporateHeaderStandardProps, NavigationItemProps } from '../../types';

type CorporateHeaderNavigationItemProps = CorporateHeaderStandardProps & NavigationItemProps;

const CorporateHeaderNavigationItem = React.forwardRef(
	(props: CorporateHeaderNavigationItemProps, ref: ForwardedRef<HTMLElement>) => {
		const { children, value } = props;
		const [css] = useStyletron();

		return <div>{value}</div>;
	},
);

export default CorporateHeaderNavigationItem;
