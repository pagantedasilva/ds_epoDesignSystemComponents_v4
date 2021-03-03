import React, { FC, ReactNode } from 'react';
import { ISmartProps } from '../types';
import { Link } from '../index';

export interface IPropTypes extends ISmartProps {}

export const DocLink: FC<IPropTypes> = props => {
	return <Link href="#" {...props} />;
};

export default React.memo(Link);
