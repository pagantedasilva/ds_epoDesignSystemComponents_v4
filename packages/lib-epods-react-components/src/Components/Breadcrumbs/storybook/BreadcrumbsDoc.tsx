import { Breadcrumbs as BaseBreadcrumbs } from '../index';
import React, { FC, ReactNode } from 'react';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * Links to be displayed
	 */
	children?: ReactNode;
	/**
	 * Display home icon on first item
	 */
	displayHomeIcon?: boolean;
}

export const Breadcrumbs: FC<IPropTypes> = props => {
	return <BaseBreadcrumbs {...props} />;
};

export default React.memo(BaseBreadcrumbs);
