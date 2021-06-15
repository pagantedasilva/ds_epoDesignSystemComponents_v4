import React, { FC, ReactNode } from 'react';
import { ISmartProps } from '../types';
import { DropdownButton } from '../index';

export interface IPropTypes extends ISmartProps {
}

export const DocDropdown: FC<IPropTypes> = props => {
	return <DropdownButton {...props} />;
};

export default React.memo(DropdownButton);
