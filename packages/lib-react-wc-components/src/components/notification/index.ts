import { webComponentHoc } from '../../utils/hoc';
import { Notification } from '@epo/epods-react-components';
import { NotificationMixins } from './NotificationMixins';

// //Attributes to change
const attr = [
	'theme',
	'position',
	'duration',
	'onClose',
	'onBlur',
	'onFocus',
	'onMouseEnter',
	'onMouseLeave',
	'name',
	'text',
	'autohide',
	'link',
];
export const notification = webComponentHoc('epo-notification', Notification, attr, NotificationMixins);

// export const toastContainer = webComponentHoc('epo-toast-container', ToasterContainer, attr, ToastMixins);
