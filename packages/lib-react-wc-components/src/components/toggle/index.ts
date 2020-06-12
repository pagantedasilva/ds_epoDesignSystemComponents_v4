import { webComponentHoc } from '../../utils/hoc';
import { Toggle } from '@epo/epods-react-components';
import { ToggleMixins } from './ToggleMixins';

//Attributes to change
const attr = ['literalType', 'disabled', 'checked', 'onChange'];
export const epoToggle = webComponentHoc('epo-toggle', Toggle, attr, ToggleMixins);
