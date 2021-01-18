import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { TYPE, KIND } from 'baseui/toast';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocFeedback: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * Toasts can be dismissed and sit on top of a view in various position options - top/right, top/center, top/left, bottom/right, bottom/center, bottom/left. Toasts are intended to provide feedback to a user and self-dismiss after a short time with an option to self-dismiss. Each toast can be colored to fit it’s status type of neutral, positive, warning and alert.
 * Accessibility
    Toast notification container element has role="alert" set on it.
    When multiple alerts are displayed and positioned relative to the browser window they won't overlap but displayed in a column way, latest notifications are displayed at the initial position of a chosen placement.
    By default, autoHideDuration is set to 0, which means a Toast will remain until dismissed by the user. If possible, try setting an autoHideDuration that makes sense for the content of the Toast. The autoHideDuration countdown will be paused when a user focuses or hovers over the Toast. The countdown will be reset once the user unfocuses or moves their mouse off of the Toast.
    Do not put important actions in Toasts. If you must put an action in a Toast, do not set an autoHideDuration.
    You can force focus to the dismiss button when a Toast mounts with the autoFocus prop (on both Toast and Toaster). Use this with caution and keep in mind that screenreaders may read the Toast's content twice (due to the focus shift and alert role).
 */
export class DocFeedback extends Component<IPropTypes, ISmartState> {
	static defaultProps = {};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Whether the feedback disappears after a while
	 */
	autohide?: boolean;
	/**
	 * The number of milliseconds to wait before automatically dismissing a feedback.
	 */
	duration?: number;
	/**
	 * TODO: Test this new possibility
	 *
	 * Feedback notification content. The children-as-function
	 * receives a dismiss method that can be called to
	 * dismiss the notification and can be used as a
	 * handler for an action inside the Feedback content.
	 */
	// children?:
	// 	| ((args: {dismiss: () => void}) => React.ReactNode)
	// 	| React.ReactNode;
	/**
	 * Feedback notification content.
	 */
	text?: string;
	/**
	 * When set to true a close button is displayed and the notification can be dismissed by a user.
	 */
	closeable?: boolean;
	/**
	 * Defines the type of feedback.
	 */
	kind?: KIND[keyof KIND];
	/**
	 * A callback function
	 */
	onClose?: () => any;
	/**
	 * A callback function
	 */
	onBlur?: (e: Event) => any;
	/**
	 * A callback function
	 */
	onFocus?: (e: Event) => any;
	/**
	 * A callback function
	 */
	onMouseEnter?: (e: Event) => any;
	/**
	 * A callback function
	 */
	onMouseLeave?: (e: Event) => any;
	/**
	 * React key attribute
	 */
	key?: React.Key;
	/**
	 * Add space to the component
	 */
	spacing?:
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl'
		| 'm-0'
		| 'm-xs'
		| 'm-s'
		| 'm-m'
		| 'm-l'
		| 'm-xl'
		| 'm-auto'
		| 'mx-0'
		| 'mx-xs'
		| 'mx-s'
		| 'mx-m'
		| 'mx-l'
		| 'mx-xl'
		| 'mx-auto'
		| 'my-0'
		| 'my-xs'
		| 'my-s'
		| 'my-m'
		| 'my-l'
		| 'my-xl'
		| 'my-auto'
		| 'mt-0'
		| 'mt-xs'
		| 'mt-s'
		| 'mt-m'
		| 'mt-l'
		| 'mt-xl'
		| 'mt-auto'
		| 'mr-0'
		| 'mr-xs'
		| 'mr-s'
		| 'mr-m'
		| 'mr-l'
		| 'mr-xl'
		| 'mr-auto'
		| 'mb-0'
		| 'mb-xs'
		| 'mb-s'
		| 'mb-m'
		| 'mb-l'
		| 'mb-xl'
		| 'mb-auto'
		| 'ml-0'
		| 'ml-xs'
		| 'ml-s'
		| 'ml-m'
		| 'ml-l'
		| 'ml-xl'
		| 'ml-auto'
		| 'm-n-xs'
		| 'm-n-s'
		| 'm-n-m'
		| 'm-n-l'
		| 'm-n-xl'
		| 'mx-n-xs'
		| 'mx-n-s'
		| 'mx-n-m'
		| 'mx-n-l'
		| 'mx-n-xl'
		| 'my-n-xs'
		| 'my-n-s'
		| 'my-n-m'
		| 'my-n-l'
		| 'my-n-xl'
		| 'mt-n-xs'
		| 'mt-n-s'
		| 'mt-n-m'
		| 'mt-n-l'
		| 'mt-n-xl'
		| 'mr-n-xs'
		| 'mr-n-s'
		| 'mr-n-m'
		| 'mr-n-l'
		| 'mr-n-xl'
		| 'mb-n-xs'
		| 'mb-n-s'
		| 'mb-n-m'
		| 'mb-n-l'
		| 'mb-n-xl'
		| 'ml-n-xs'
		| 'ml-n-s'
		| 'ml-n-m'
		| 'ml-n-l'
		| 'ml-n-xl';
}

export default DocFeedback;
