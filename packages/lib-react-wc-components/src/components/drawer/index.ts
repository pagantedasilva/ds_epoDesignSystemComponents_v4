import { webComponentHoc } from '../../utils/hoc';
import { Drawer } from '@epo/epods-react-components';
import { DrawerMixins } from './DrawerMixins';

//Attributes to change
const attr = ['isOpen', 'onClose', 'position', 'size', 'title'];
export const drawer = webComponentHoc('epo-drawer', Drawer, attr, DrawerMixins);
