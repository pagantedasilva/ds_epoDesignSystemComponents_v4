import { webComponentHoc } from '../../utils/hoc';
import { Tooltip } from '@epo/epods-react-components';
import { TooltipMixins } from './TooltipMixins';

//Attributes to change
const attr = ['position', 'content', 'iconBefore', 'iconAfter'];
export const tooltip = webComponentHoc('epo-tooltip', Tooltip, attr, TooltipMixins);
