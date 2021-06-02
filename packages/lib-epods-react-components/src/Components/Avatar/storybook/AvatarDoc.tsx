import React, { FC } from 'react';
import { Avatar } from '../index';
import { ISmartCustomProps } from '../types';

export interface IPropTypes extends ISmartCustomProps {

}

export const DocAvatar: FC<IPropTypes> = props => {
	return <Avatar {...props} />;
};

export default React.memo(Avatar);
