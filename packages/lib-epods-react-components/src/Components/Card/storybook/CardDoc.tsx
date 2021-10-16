import React, { FC, ReactNode } from 'react';
import { Card as BaseCard } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {}

export const Card: FC<IPropTypes> = props => {
	return <BaseCard {...props} />;
};

export default React.memo(BaseCard);
