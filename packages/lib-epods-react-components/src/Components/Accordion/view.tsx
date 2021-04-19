import React from 'react';
import { Accordion } from 'baseui/accordion';
import { IDummyProps } from './types';

export const View = (props: IDummyProps) => {
	return <Accordion {...props} />;
};
