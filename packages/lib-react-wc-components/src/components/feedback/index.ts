import { webComponentHoc } from '../../utils/hoc';
import { Feedback } from '@epo/epods-react-components';
import { FeedbackMixins } from './FeedbackMixins';

// //Attributes to change
const attr = ['theme', 'kind', 'position', 'duration', 'link', 'text', 'name', 'autohide'];
export const feedback = webComponentHoc('epo-feedback', Feedback, attr, FeedbackMixins);

// export const toastContainer = webComponentHoc('epo-toast-container', ToasterContainer, attr, ToastMixins);
