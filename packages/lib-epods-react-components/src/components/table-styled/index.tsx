import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Client as Styletron } from 'styletron-engine-atomic';

import { ISmartProps, ISmartState } from './types';
import View from './view';
import { FirstArgument } from 'utils/types/Misc';
import { withPermissions } from 'hoc';
import { withStyletron } from 'hoc/withStyletron';

export const EpoTableStyled = (props: ISmartProps) => {
	// const { data, columns, ...rest } = props;
	// return <View {...rest} data={data} columns={columns} title="Table Title" />;
	return <View title={props.title} data={props.data} />;
};

export const TableStyled = withPermissions(EpoTableStyled);
