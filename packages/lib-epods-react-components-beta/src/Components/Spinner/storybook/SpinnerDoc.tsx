import { Spinner } from '../index';
import React, { FC, ReactNode } from 'react';

/**
 * Spinners provide cues for actions and events. These fundamental components
 * allow users to process actions or navigate an experience.
 */

export interface IPropTypes {	
	/**
	 * aria-label attribute
	 */
	'aria-label'?: string;
	/**
	 * Size used for the spinner.
	 */
	size?: number | string;
	/**
	 * Color used for the spinner.
	 */
	color?: string;
	/**
	 * Title attribute.
	 */
	title?: string;
}

export const DocSpinner: FC<IPropTypes> = (props) => {
    return (
        <Spinner {...props} />
    )
}

export default React.memo(Spinner);