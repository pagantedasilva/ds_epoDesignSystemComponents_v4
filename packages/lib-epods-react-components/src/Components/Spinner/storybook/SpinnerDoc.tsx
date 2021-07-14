import { Spinner } from '../index';
import React, { FC, ReactNode } from 'react';

import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	/**
	 * Size attribute.
	 */
	size?: number;
	/**
	 * Theme attribute.
	 */
	theme?: 'default' | 'warning' | 'positive' | 'error';
}

export const DocSpinner: FC<IPropTypes> = props => {
	return <Spinner {...props} />;
};

export default React.memo(Spinner);
