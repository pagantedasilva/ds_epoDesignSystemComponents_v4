import React from 'react';
import { Accordion } from 'baseui/accordion';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../hoc';

type EpoAType = IDummyProps & withPermissionsProps;

export const View = (props: EpoAType) => {
	return <Accordion {...props} />;
};
