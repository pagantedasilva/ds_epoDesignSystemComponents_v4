import { Paginator } from '../index';
import React, { FC } from 'react';
import { ISmartState } from '../types';

export interface IPropTypes extends ISmartState {
	/**
	 * Unique identifier of the element.
	 */
	id?: string;
	/**
	 * An array of objects to display.
	 */
	value?: any[];
	/**
	 * Header content of the table.
	 */
	header?: any;
	/**
	 * Footer content of the table.
	 */
	footer?: any;
	/**
	 * Inline style of the component.
	 */
	style?: object;
	/**
	 * 	Style class of the component.
	 */
	className?: string;
	/**
	 * Inline style of the table element.
	 */
	tableStyle?: object;
	/**
	 * Style class of the table element.
	 */
	tableClassName?: string;
	/**
	 * 	When specified as true, enables the pagination.
	 */
	paginator?: boolean;
	/**
	 * Position of the paginator, options are "top","bottom" or "both".
	 */
	paginatorPosition?: string;
	/**
	 * Whether to show it even there is only one page.
	 */
	alwaysShowPaginator?: boolean;
	/**
	 * Template of the paginator.
	 */
	paginatorTemplate?: string;
	/**
	 * 
	 */
	forwardedRef?: any;
}

// export const DocDataTable: FC<IPropTypes> = props => {
// 	return <Paginator {...props} />;
// };

// export default React.memo(Paginator);
