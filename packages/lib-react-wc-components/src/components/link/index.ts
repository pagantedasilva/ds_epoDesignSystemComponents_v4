import { webComponentHoc } from '../../utils/hoc';
import { Link } from '@epo/epods-react-components';
import { LinkMixins } from './LinkMixins';

//Attributes to change

const attr = ['tooltip', 'onClick', 'url', 'iconBefore', 'iconAfter', 'label'];
export const link = webComponentHoc('epo-link', Link, attr, LinkMixins);
