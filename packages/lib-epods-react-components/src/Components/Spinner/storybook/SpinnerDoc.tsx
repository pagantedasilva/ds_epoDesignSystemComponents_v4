import { Spinner as BaseSpinner } from '../index';
import React, { FC } from 'react';

import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * Size attribute.
	 */
	size?: string;
	/**
	 * Theme attribute.
	 */
	theme?: 'default' | 'warning' | 'positive' | 'error';
}

export const Spinner: FC<IPropTypes> = props => {
	return <BaseSpinner {...props} />;
};

export default React.memo(Spinner);
