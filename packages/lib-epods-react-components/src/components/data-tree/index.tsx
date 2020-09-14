import React, { useState, useEffect } from 'react';
import { ISmartProps, ISmartState } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';

export const EpoDataTree = (props: ISmartProps) => {
	const { ...rest } = props;
	return <View ref={props.forwardedRef} {...rest} />;
};

export const DataTree = withPermissions(EpoDataTree);
