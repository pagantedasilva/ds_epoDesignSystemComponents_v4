import React, { FC, ReactNode } from 'react';
import { Card } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {}

export const DocCard: FC<IPropTypes> = props => {
	return <Card {...props} />;
};

export default React.memo(Card);
