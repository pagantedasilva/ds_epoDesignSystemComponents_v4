import { Breadcrumbs } from '../index';
import React, { FC, ReactNode } from 'react';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * Items to be displayed.
	 */
	items?: any[];
	/**
	 * Items to be displayed.
	 */
	children?: ReactNode;
	/**
	 * Show collapsed on render.
	 */
	collapse?: boolean;
	/**
	 * Add a chevron after last item
	 */
	showTrailingSeparator?: boolean;
}

export const DocBreadcrumbs: FC<IPropTypes> = props => {
	return <Breadcrumbs {...props} />;
};

export default React.memo(Breadcrumbs);
