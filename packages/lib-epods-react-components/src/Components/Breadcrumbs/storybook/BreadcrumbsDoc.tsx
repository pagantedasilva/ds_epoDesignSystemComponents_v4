import { Breadcrumbs } from '../index';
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

export const DocBreadcrumbs: FC<IPropTypes> = props => {
	return <Breadcrumbs {...props} />;
};

export default React.memo(Breadcrumbs);
