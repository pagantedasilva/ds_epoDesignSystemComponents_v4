import { NavigationItemType } from "../../NavigationItem/types";

export const navigation: NavigationItemType[] = [
    {
        icon: 'markunread',
        label: 'Mail',
        badge: '32',
        to: 'mail SECTION',
    },
    {
        icon: 'phone',
        label: 'Phone book',
        to: 'phone SECTION',
    },
    {
        icon: 'account_balance',
        label: 'Balance',
        to: 'balance SECTION',
    },
    {
        icon: 'shopping_cart',
        label: 'Shopping cart',
        badge: '4',
        to: 'shopping cart SECTION',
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
                        to: 'language SECTION',
                    },
                    {
                        icon: '',
                        label: 'Notifications',
                        submenu: [
                            {
                                icon: '',
                                label: 'Email Notifications',
                                to: 'email notifications SECTION',
                            },
                            {
                                icon: '',
                                label: 'SMS Notifications',
                                to: 'sms notifications SECTION',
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
                                                to: 'language SECTION',
                                            },
                                            {
                                                icon: '',
                                                label: 'Go lower 1.2',
                                                badge: 'OK',
                                                submenu: [
                                                    {
                                                        icon: '',
                                                        label: 'Go lower 1.2.1',
                                                        to: 'email notifications SECTION',
                                                    },
                                                    {
                                                        icon: 'mode_edit',
                                                        label: 'Go lower 1.1.2',
                                                        to: 'sms notifications SECTION',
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
                                                        to: 'email notifications SECTION',
                                                    },
                                                    {
                                                        icon: '',
                                                        label: 'Go lower 1.3.4',
                                                        to: 'sms notifications SECTION',
                                                    },
                                                ],
                                            },
                                        ],
                                    },
                                    {
                                        icon: '',
                                        label: 'And lower 2',
                                        to: 'privacy SECTION',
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
                to: 'privacy SECTION',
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
                        to: 'Sub-navigation Item 1 SECTION',
                    },
                    {
                        icon: '',
                        label: 'Sub-navigation Item 2',
                        to: 'Sub-navigation Item 2 SECTION',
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
                        to: 'Sub-item 1 SECTION',
                    },
                    {
                        icon: '',
                        label: 'Sub-item 2',
                        to: 'Sub-item 2 SECTION',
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
                        to: 'user management SECTION',
                    },
                    {
                        icon: '',
                        label: 'Permissions',
                        to: 'permissions SECTION',
                    },
                ],
            },
            {
                icon: '',
                label: 'Regular User',
                to: 'regular user SECTION',
            },
        ],
    },
];
