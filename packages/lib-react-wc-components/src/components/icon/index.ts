import { webComponentHoc } from '../../utils/hoc';
import { Icon } from '@epo/epods-react-components';
import { IconMixins } from './IconMixins';

//Attributes to change
const attr = ['icon'];
export const icon = webComponentHoc('epo-icon', Icon, attr, IconMixins);
