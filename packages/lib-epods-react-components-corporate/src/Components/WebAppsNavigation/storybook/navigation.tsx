import { NavigationItemType } from '../../NavigationItem/types';

export const navigation: NavigationItemType[] = [
  {
    icon: 'markunread',
    label: 'Mail',
    badge: '32',
    click: () => console.log('mail'),
  },
  {
    icon: 'phone',
    label: 'Phone book',
    click: () => console.log('phone'),
  },
  {
    icon: 'account_balance',
    label: 'Balance',
    click: () => console.log('balance'),
  },
  {
    icon: 'shopping_cart',
    label: 'Shopping cart',
    badge: '4',
    click: () => console.log('shopping_cart'),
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
            click: () => console.log('language'),
          },
          {
            icon: '',
            label: 'Notifications',
            submenu: [
              {
                icon: '',
                label: 'Email Notifications',
                click: () => console.log('email_notifications'),
              },
              {
                icon: '',
                label: 'SMS Notifications',
                click: () => console.log('sms_notifications'),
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
                        click: () => console.log('language'),
                      },
                      {
                        icon: '',
                        label: 'Go lower 1.2',
                        badge: 'OK',
                        submenu: [
                          {
                            icon: '',
                            label: 'Go lower 1.2.1',
                            click: () => console.log('email_notifications'),
                          },
                          {
                            icon: 'mode_edit',
                            label: 'Go lower 1.1.2',
                            click: () => console.log('sms_notifications'),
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
                            click: () => console.log('email_notifications'),
                          },
                          {
                            icon: '',
                            label: 'Go lower 1.3.4',
                            click: () => console.log('sms_notifications'),
                          },
                        ],
                      },
                    ],
                  },
                  {
                    icon: '',
                    label: 'And lower 2',
                    click: () => console.log('privacy'),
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
        click: () => console.log('privacy'),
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
            click: () => console.log('subnavigation_item_1'),
          },
          {
            icon: '',
            label: 'Sub-navigation Item 2',
            click: () => console.log('subnavigation_item_2'),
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
            click: () => console.log('Subitem_1'),
          },
          {
            icon: '',
            label: 'Sub-item 2',
            click: () => console.log('Subitem_2'),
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
            click: () => console.log('user_management'),
          },
          {
            icon: '',
            label: 'Permissions',
            click: () => console.log('permissions'),
          },
        ],
      },
      {
        icon: '',
        label: 'Regular User',
        click: () => console.log('regular_user'),
      },
    ],
  },
];
