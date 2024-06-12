import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, useContext, useEffect, useState } from 'react';
import { CorporateHeaderContext } from '../..';
import { CorporateHeaderNavigationItemProps } from '../../types';
import CorporateHeaderNavigationItemView from '../../views/NavigationItemView';
import { level2RightStyles } from '../../sections/Menu/styles';

const CorporateHeaderNavigationItemLvl2Right = React.forwardRef(
	(props: CorporateHeaderNavigationItemProps, ref: ForwardedRef<HTMLElement>) => {
		const { children } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderContext);

		return <div className={css({ ...level2RightStyles })}>{children}</div>;
	},
);

export default CorporateHeaderNavigationItemLvl2Right;
