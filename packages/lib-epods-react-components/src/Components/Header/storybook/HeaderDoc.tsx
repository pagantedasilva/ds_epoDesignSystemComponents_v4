import { Header } from '../index';
import React, { FC, ReactNode } from 'react';
import { ISmartProps } from '../types';

export interface IPropTypes extends ISmartProps {}

export const DocHeader: FC<IPropTypes> = props => {
	return <Header {...props} />;
};

export default React.memo(Header);
