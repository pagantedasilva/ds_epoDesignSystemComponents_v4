import React from 'react';
import { Avatar } from 'baseui/avatar';
import { IDummyProps } from './types';
import { overrides } from './overrides';

export const View = (props: IDummyProps) => {
	const AvatarComponent = () => {
		return (
			<Avatar {...props} overrides={overrides(props)}/>
		);
	};
	return <AvatarComponent />;
};