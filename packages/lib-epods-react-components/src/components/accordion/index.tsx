import React from 'react';
import { View } from './view';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { withStyletron } from '../../hoc/withStyletron';
import { IDummyProps } from './types';

/**
 * EpoType
 */
type EpoType = IDummyProps & withPermissionsProps;

/**
 * Accodion
 */

const EpoAccordion = (props: EpoType) => {
	return <View {...props} />;
};

export const Accordion = EpoAccordion;
export const StAccordion = withStyletron(Accordion);
