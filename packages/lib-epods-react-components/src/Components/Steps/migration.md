# Migration to v4

## Migration guide

One of the highlights of DSv4 is the update of PrimeReact components from v6 to v10. While this change brings new features and a lot of improvements, it also brings some changes for the Steps component previusly called Stepper.

## Update highlights

In this section we will highlight some features that come with this update. It is important to note that we slimmed down our interference with the native component. To know all the things the Steps has to offer, it is highly encouraged to check [PrimeReact's official documentation](https://primereact.org/datatable/).

### Main highlight

- **Templates:** new feature that allows to add icons in the steps without changing any CSS.

## Prop updates

On v3 Stepper component there is a property that manages all the different variants of the component:
`variant: 'circle' | 'square' | 'circle-number' | 'square-number' | 'square-icon' | 'square-icon-centered'`

On the v4 component, we have splited those variants by combining three different properties:

| Name      | Comment                               | Values                                                 |
| --------- | ------------------------------------- | ------------------------------------------------------ |
| variant   | Shows different layouts for the steps | `'circle', 'square', 'circle-number', 'square-number'` |
| size      | Defines the size of the step          | `'default', 'large`                                    |
| placement | Justify the Steps component           | `'left', 'center'`                                     |

## Header-neutral `PROPS_CLEANUP`

Removal of legacy props no longer used. Deprecation of props with typos and addition of same props with correct names.

> [!NOTE]
> Deprecated properties will be removed in the next version of DS, please use their new counterparts

### Prop updates

| Name                                  | Comment                                                    |
| ------------------------------------- | ---------------------------------------------------------- |
| backgroundColor                       | Property removed                                           |
| sidebarToggleClassName                | Property updated, use `sidebarIconToggleClassName` instead |
| sidebarState                          | Property updated, use `sidebarIsOpen` instead              |
| enableAppSwitcher                     | Property removed, use `IUtilityButtonProps ` instead       |
| onClickEnableAppSwitcher              | Property removed, use `IUtilityButtonProps ` instead       |
| enableSettings                        | Property removed, use `IUtilityButtonProps ` instead       |
| onClickEnableSettings                 | Property removed, use `IUtilityButtonProps ` instead       |
| enableHelp                            | Property removed, use `IUtilityButtonProps ` instead       |
| onClickEnableHelp                     | Property removed, use `IUtilityButtonProps ` instead       |
| enable2ndWindow                       | Property removed, use `IUtilityButtonProps ` instead       |
| onClickEnable2ndWindow                | Property removed, use `IUtilityButtonProps ` instead       |
| isAppSwitcherDraggable                | Property removed                                           |
| appSwitcherApplications               | Property removed                                           |
| appSwitcherLocalStorageKey            | Property removed                                           |
| appSwitcherIconography                | Property removed                                           |
| appSwitcherHasLocalStoragePersistency | Property removed                                           |
| onUserStateChange                     | Property removed                                           |
| settingsTitle                         | Property removed, use `IUtilityButtonProps ` instead       |
| settingsContainer                     | Property removed, use `IUtilityButtonProps ` instead       |
| helpTitle                             | Property removed, use `IUtilityButtonProps ` instead       |
| helpContainer                         | Property removed, use `IUtilityButtonProps ` instead       |
| appSwitcherTitle                      | Property removed, use `IUtilityButtonProps ` instead       |

## Known issues

Here you will find a list of known issues with the Steps component.

- When using templates, arrow keys are not working for focusing previous/next step

---

> [!NOTE]
>
> # Did we miss anything?
>
> If you find any missing details or discrepancies in this document, we encourage you to reach out. Your feedback helps us keep our documentation accurate and reliable.
>
> Do you have questions regarding the DataTable, the v4 update, or any other DS component? Join us in our weekly [open doors sessions](https://designsystem.internal.epo.org/resources-and-support/open-door-sessions)
