import React from 'react';
import { EpoPanel as PanelView } from './viewPanel';
import { EpoDecoupledPanel as EpoDecoupledPanelView } from './viewDecoupledPanel';
import { EpoAccordion as EpoAccordionView } from './view';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { withStyletron } from '../../hoc/withStyletron';
import { IDummyProps } from './types';

/**
 * Panel
 */
type EpoType = IDummyProps & withPermissionsProps;

const EpoPanel = (props: EpoType) => {
	return <PanelView {...props} />;
};
export const Panel = EpoPanel;
export const StPanel = withStyletron(Panel);

/**
 * Decoupled Panel
 */

const EpoDecoupledPanel = (props: EpoType) => {
	return <EpoDecoupledPanelView {...props} />;
};

export const DecoupledPanel = EpoDecoupledPanel;
export const StDecoupledPanel = withStyletron(DecoupledPanel);

/**
 * Accodion
 */

const EpoAccordion = (props: EpoType) => {
	return <EpoAccordionView {...props} />;
};

export const Accordion = EpoAccordion;
export const StAccordion = withStyletron(Accordion);
