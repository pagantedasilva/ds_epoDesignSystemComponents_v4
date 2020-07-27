import React, { useState, useEffect } from 'react';
import { ISmartProps, ISmartState } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';

export const EpoDataTable = (props: ISmartProps) => {
	const { ...rest } = props;
	return <View {...rest} />;
};

export const DataTable = withPermissions(EpoDataTable);
