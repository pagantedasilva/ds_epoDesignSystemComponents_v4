import { webComponentHoc } from '../../utils/hoc';
import { Dialog } from '@epo/epods-react-components';
import { DialogMixins } from './DialogMixins';

//Attributes to change
const attr = ['header', 'icon', 'isOpen', 'onClose', 'cancelButton', 'primaryButton'];
export const dialog = webComponentHoc('epo-dialog', Dialog, attr, DialogMixins);
