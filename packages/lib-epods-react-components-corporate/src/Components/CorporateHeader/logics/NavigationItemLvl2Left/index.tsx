import { useStyletron } from '@epo/epods-react-components-neutral/src/Themes';
import React, { ForwardedRef, useContext, useEffect, useState } from 'react';
import { CorporateHeaderContext } from '../..';
import { CorporateHeaderNavigationItemProps } from '../../types';
import CorporateHeaderNavigationItemView from '../../views/NavigationItemView';
import { level2LeftStyles } from '../../sections/Menu/styles';

const CorporateHeaderNavigationItemLvl2Left = React.forwardRef(
	(props: CorporateHeaderNavigationItemProps, ref: ForwardedRef<HTMLElement>) => {
		const { children } = props;
		const [css] = useStyletron();
		const context = useContext(CorporateHeaderContext);

		return <div className={css({ ...level2LeftStyles })}>{children}</div>;
	},
);

export default CorporateHeaderNavigationItemLvl2Left;
