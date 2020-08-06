/* eslint-disable @typescript-eslint/no-use-before-define */
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Client as Styletron } from 'styletron-engine-atomic';

import { ISmartProps, ISmartState, ISmartPropsLite } from './types';
import View from './view';
import { FirstArgument } from 'utils/types/Misc';
import { withPermissions, withPermissionsProps } from '../../hoc/withPermissions';
import { withStyletron } from '../../hoc/withStyletron';

type EpoType = ISmartProps & withPermissionsProps;

export const EpoTabs = (props: EpoType) => {
	return <View {...props} />;
};

export const Tabs = EpoTabs;
