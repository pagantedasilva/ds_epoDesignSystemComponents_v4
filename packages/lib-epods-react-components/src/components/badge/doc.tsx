import React, { Component, ReactNode } from 'react';
import { IBadgeProps } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';

type PropsType = IBadgeProps & withPermissionsProps;

/**
 * Badge displays a number, typically a counter.
 *
 * Red badges are specifically used for informative actions or alerts like new emails or messages.
 *
 * Green badges are specifically used to show the number of applied filters.
 */
export class DocBadge extends Component<IPropTypes> {
	static defaultProps = {
		color: 'red',
		ariaLabelledby: 'badge',
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * A11y properties
	 * Sets the aria-label attribute.
	 */
	'aria-label'?: string;
	/**
	 * A11y properties
	 * Sets the aria-labelledby attribute.
	 */
	'aria-labelledby'?: string;
	/**
	 * Badge available colors. Red by default.
	 */
	color?: 'red' | 'green' | 'primary';
	/**
	 * Visible label
	 */
	children: ReactNode;
	/**
	 * Add space to the component
	 */
	spacing?:
		| 'space-inset-xs'
		| 'space-inset-s'
		| 'space-inset-m'
		| 'space-inset-l'
		| 'space-inset-xl'
		| 'space-inset-squish-s'
		| 'space-inset-squish-m'
		| 'space-inset-squish-l'
		| 'space-inset-strech-s'
		| 'space-inset-strech-m'
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl';
}

export default DocBadge;
