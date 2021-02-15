import { Breadcrumbs } from '../index';
import React, { FC, ReactNode } from 'react';

/**
 * Breadcrumbss provide cues for actions and events. These fundamental components
 * allow users to process actions or navigate an experience.
 */

export interface IPropTypes {
	/**
	 * Sets the aria-label attribute.
	 */
	ariaLabel?: string;
	/**
	 * Sets the id attribute of the internal input element. Allows for usage with labels.
	 */
	id?: string;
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
	 * 
	 */
	name?: string;
	/**
	 * Add a chevron after last item
	 */
	showTrailingSeparator?: boolean;
	/**
	 * 
	 */
	className?: string;
}

export const DocBreadcrumbs: FC<IPropTypes> = props => {
	return <Breadcrumbs {...props} />;
};

export default React.memo(Breadcrumbs);
