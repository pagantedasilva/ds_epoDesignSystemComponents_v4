import { webComponentHoc } from '../../utils/hoc';
import { Accordion, DecoupledPanel, Panel } from '@epo/epods-react-components';
import { AccordionMixins } from './AccordionMixins';

//Attributes to change
const attr = ['title', 'multiple', 'expanded'];
export const accordion = webComponentHoc('epo-accordion', Accordion, attr, AccordionMixins);

const attr2 = ['title', 'expanded', 'action', 'onAction'];
export const panel = webComponentHoc('epo-panel', Panel, attr2, AccordionMixins);

const attr3 = ['title', 'expanded', 'cover', 'action', 'onAction'];
export const decoupledPanel = webComponentHoc('epo-decoupled-panel', DecoupledPanel, attr3, AccordionMixins);
