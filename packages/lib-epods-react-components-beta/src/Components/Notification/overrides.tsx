import {
	notificationBaseStyle,
	notificationCloseStyle,
} from './styles';

export const overrides = (kindNotification: any) => {
    return {
        Body: {
            style: notificationBaseStyle(kindNotification),
        },
        CloseIcon: {
            style: notificationCloseStyle,
        },
    }
}