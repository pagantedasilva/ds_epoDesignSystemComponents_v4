import React from 'react';
import { EpoDecoupledPanel as EpoDecoupledPanelView } from './viewDecoupledPanel';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { withStyletron } from '../../hoc/withStyletron';
import { IDummyProps } from './types';

/**
 * Panel
 */
type EpoType = IDummyProps & withPermissionsProps;

/**
 * Decoupled Panel
 */

const EpoDecoupledPanel = (props: EpoType) => {
	return <EpoDecoupledPanelView {...props} />;
};

export const DecoupledPanel = EpoDecoupledPanel;
export const StDecoupledPanel = withStyletron(DecoupledPanel);
