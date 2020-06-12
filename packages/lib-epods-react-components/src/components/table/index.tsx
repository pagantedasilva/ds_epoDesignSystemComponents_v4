import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Client as Styletron } from 'styletron-engine-atomic';

import { ISmartProps, ISmartState } from './types';
import View from './view';
import { FirstArgument } from 'utils/types/Misc';
import { withPermissions } from 'hoc';
import { withStyletron } from 'hoc/withStyletron';

export const EpoTable = (props: ISmartProps) => {
	const { data, columns, ...rest } = props;
	return <View {...rest} data={data} columns={columns} />;
};

export const Table = withPermissions(EpoTable);
