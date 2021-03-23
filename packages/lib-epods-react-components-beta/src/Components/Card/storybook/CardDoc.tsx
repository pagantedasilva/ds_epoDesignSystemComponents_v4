import React, { FC, ReactNode } from 'react';
import { Card } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {
	header: React.ReactNode,
	/**
	 * Card content.
	 */
	children?: React.ReactNode;
}

export const DocCard: FC<IPropTypes> = props => {
	return <Card title="Card title doc" {...props} />;
};

export default React.memo(Card);
