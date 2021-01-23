import React from 'react';
import { View } from './view';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

/**
 * EpoType
 */
type EpoType = IDummyProps & withPermissionsProps;

/**
 * Accodion
 */

export const Accordion = (props: EpoType) => {
	return <View {...props} />;
};
