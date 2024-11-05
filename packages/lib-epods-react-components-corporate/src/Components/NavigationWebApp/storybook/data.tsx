import { NavigationItemType } from "../../NavigationItem/types";

export const navigation: NavigationItemType[] = [
    {
        icon: 'markunread',
        label: 'Mail',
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
                        to: () => console.log('language SECTION'),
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
