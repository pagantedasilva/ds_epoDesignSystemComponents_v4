import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocBreadcrumbs: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * The select and search controls allow the user to select an option or options.
 *
 * Select menus in Base hover atop of a selection menu while providing a simple list of options. Proper spacing, color, and a check-mark are clear indicators of a selection. Each menu is scrollable, if applicable.
 *
 * Note: by default, id and label are default properties that Select components look for in options array objects. To adapt to custom properties, use the labelKey and valueKey to override the defaults.
 */
export class DocBreadcrumbs extends Component<IPropTypes, ISmartState> {
	static defaultProps = {
		collapse: false,
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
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
}

export default DocBreadcrumbs;
