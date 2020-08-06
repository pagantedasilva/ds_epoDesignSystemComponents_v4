import { webComponentHoc } from '../../utils/hoc';
import { DecoupledPanel, Panel } from '@epo/epods-react-components';
import { AccordionMixins } from './AccordionMixins';

//Attributes to change

const attr2 = ['title', 'expanded', 'action', 'onAction'];
export const panel = webComponentHoc('epo-panel', Panel, attr2, AccordionMixins);

const attr3 = ['title', 'expanded', 'cover', 'action', 'onAction'];
export const decoupledPanel = webComponentHoc('epo-decoupled-panel', DecoupledPanel, attr3, AccordionMixins);
