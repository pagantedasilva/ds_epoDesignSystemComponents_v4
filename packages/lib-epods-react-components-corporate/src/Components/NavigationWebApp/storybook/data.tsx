import { NavigationItemType } from "../../NavigationItem/types";

export const navigation: NavigationItemType[] = [
    {
        icon: 'markunread',
        label: 'Mail',
        badge: '32',
        to: 'mail',
    },
    {
        icon: 'phone',
        label: 'Phone book',
        to: 'phone',
    },
    {
        icon: 'account_balance',
        label: 'Balance',
        to: 'balance',
    },
    {
        icon: 'shopping_cart',
        label: 'Shopping cart',
        badge: '4',
        to: 'shopping_cart',
    },
    {
        icon: 'wrench',
        label: 'Preferences',
        submenu: [
            {
                icon: 'settings',
                label: 'General Settings',
                submenu: [
                    {
                        icon: '',
                        label: 'Language',
                        to: 'language',
                    },
                    {
                        icon: '',
                        label: 'Notifications',
                        submenu: [
                            {
                                icon: '',
                                label: 'Email Notifications',
                                to: 'email_notifications',
                            },
                            {
                                icon: '',
                                label: 'SMS Notifications',
                                to: 'sms_notifications',
                            },
                            {
                                icon: 'arrow_forward',
                                label: 'Go Lower',
                                submenu: [
                                    {
                                        icon: '',
                                        label: 'And lower 1',
                                        submenu: [
                                            {
                                                icon: '',
                                                label: 'Go lower 1.1',
                                                to: 'language',
                                            },
                                            {
                                                icon: '',
                                                label: 'Go lower 1.2',
                                                badge: 'OK',
                                                submenu: [
                                                    {
                                                        icon: '',
                                                        label: 'Go lower 1.2.1',
                                                        to: 'email_notifications',
                                                    },
                                                    {
                                                        icon: 'mode_edit',
                                                        label: 'Go lower 1.1.2',
                                                        to: 'sms_notifications',
                                                    },
                                                ],
                                            },
                                            {
                                                icon: '',
                                                label: 'Go lower 1.3',
                                                submenu: [
                                                    {
                                                        icon: '',
                                                        label: 'Go lower 1.3.3',
                                                        to: 'email_notifications',
                                                    },
                                                    {
                                                        icon: '',
                                                        label: 'Go lower 1.3.4',
                                                        to: 'sms_notifications',
                                                    },
                                                ],
                                            },
                                        ],
                                    },
                                    {
                                        icon: '',
                                        label: 'And lower 2',
                                        to: 'privacy',
                                    },
                                ],
                            },
                        ],
                    },
                ],
            },
            {
                icon: '',
                label: 'Privacy',
                to: 'privacy',
            },
        ],
    },
    {
        icon: 'lightbulb_outline',
        label: 'Ideas',
        submenu: [
            {
                icon: '',
                label: 'Item 1',
                submenu: [
                    {
                        icon: '',
                        label: 'Sub-navigation Item 1',
                        to: 'subnavigation_item_1',
                    },
                    {
                        icon: '',
                        label: 'Sub-navigation Item 2',
                        to: 'subnavigation_item_2',
                    },
                ],
            },
            {
                icon: '',
                label: 'Item 2',
                submenu: [
                    {
                        icon: '',
                        label: 'Sub-item 1',
                        to: 'Subitem_1',
                    },
                    {
                        icon: '',
                        label: 'Sub-item 2',
                        to: 'Subitem_2',
                    },
                ],
            },
        ],
    },
    {
        icon: 'person',
        label: 'Users',
        submenu: [
            {
                icon: '',
                label: 'Admin',
                submenu: [
                    {
                        icon: '',
                        label: 'User Management',
                        to: 'user_management',
                    },
                    {
                        icon: '',
                        label: 'Permissions',
                        to: 'permissions',
                    },
                ],
            },
            {
                icon: '',
                label: 'Regular User',
                to: 'regular_user',
            },
        ],
    },
];

export const languages: NavigationItemType[] = [
    {
        label: 'English',
        to: 'english',
    },
    {
        label: 'French',
        to: 'french',
    },
    {
        label: 'German',
        to: 'german',
    },
];