import React from 'react';
import { EpoPanel as PanelView } from './viewPanel';
import { EpoDecoupledPanel as EpoDecoupledPanelView } from './viewDecoupledPanel';
import { EpoAccordion as EpoAccordionView } from './view';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { withStyletron } from '../../hoc/withStyletron';
import { IPanel } from './typesPanel';
import { IDecoupledPanel } from './typesDecoupledPanel';
import { IAccordion } from './typesAccordion';

/**
 * Panel
 */
type EpoPanelType = IPanel & withPermissionsProps;

const EpoPanel = (props: EpoPanelType) => {
	return <PanelView {...props} />;
};
export const Panel = EpoPanel;
export const StPanel = withStyletron(Panel);

/**
 * Decoupled Panel
 */
type EpoDecoupledPanelType = IDecoupledPanel & withPermissionsProps;

const EpoDecoupledPanel = (props: EpoDecoupledPanelType) => {
	return <EpoDecoupledPanelView {...props} />;
};

export const DecoupledPanel = EpoDecoupledPanel;
export const StDecoupledPanel = withStyletron(DecoupledPanel);

/**
 * Accodion
 */
type EpoAccordionType = IAccordion & withPermissionsProps;

const EpoAccordion = (props: EpoAccordionType) => {
	return <EpoAccordionView {...props} />;
};

export const Accordion = EpoAccordion;
export const StAccordion = withStyletron(Accordion);
