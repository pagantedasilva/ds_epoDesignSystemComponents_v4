# How to use

## Import the component

```js
import { Header} from '@epo/epods-react-components/lib/Components/Header-next';
```

## Basic usage

```js
    <Header
 hamburgerMenu
 epoLogo
 neutralLogo
 productName
 leftLayout
 size
 epoLogoSrcPath
 epoLogoTargetUrl
 onHamburgerMenu
 onClickEpoLogo
 onClickProductName 
 search
 onSearchType
 customUtilities
 searchButton
 onClickSearchButton
 connectivityStatu
 onClickConnectivityStatus
 languageSelector
 onClickLanguageSelector
 voiceCommand
 onClickVoiceCommand
 themeSwitch
 onThemeSwitch
 secondWindow
 onClickSecondWindow
 keyboardShortcut
 onClickKeyboardShortcut
 settings
 onClickSettings
 help
 onClickHelp
 globalNavigation
 onClickGlobalNavigation
 username
 onClickAvatar
 rightLayout
 shortcuts
 zIndex
 backgroundColor
 className
 loggedInUser
/>
```

- *hamburgerMenu* `boolean` - enables the hamburger menu
- *epoLogo* `boolean` - internal project logo
- *neutralLogo* `React.Node` - neutral project logo
- *productName* `string` - project name
- *leftLayout* `React.Node`- left side of the header component
- *rightLayout* `React.Node` - left side of the header component
- *size* `number`- only default, compact and large sizes are accepted
- *epoLogoSrcPath* `string`- path to image logo. Skip epoLogo/neutralLogo when it is set
- *epoLogoTargetUrl* `string` - target url for logo
- *onHamburgerMenu* - click event for hamburger menu
- *onClickEpoLogo* `(event: MouseEvent) => void` - click event for EPO Logo menu
- *onClickProductName* `(event: MouseEvent) => void` - click event for product name
- *search* `boolean`- enables the input search
- *onSearchType* - change event for search input
- *searchButton* `boolean` - enables search button
- *onClickSearchButton* `(event: MouseEvent) => void` - click event for search button
- *languageSelector* `boolean` - enables language dropdown
- *onClickLanguageSelector* `(event: MouseEvent) => void` - click event when language is clicked
- *keyboardShortcut* `boolean` - enables the keyboard shorcuts panel. Enabling the property has to be done with setup of keyboard navavigation library. Component has integrated the drawer of the keyboard shortcuts. Go at the root of your application and make configurations as:

  - import the keyboard shortcut library

  ```js
   import { KeyboardShortcutsProvider } from '@epo/epods-react-components/lib/Lib/KeyboardShortcuts';
   import type { KeyboardShortcutDefinition } from '@epo/epods-react-components/lib/Lib/KeyboardShortcuts';
  ```

  - use the library

  ```js
   <StyletronProvider value={engine}>
    <BaseProvider theme={Theme>
        <KeyboardShortcutsProvider
     allShortcuts={KEYBOARD_SHORTCUTS} 
     offset="65px">
     <App />
        </KeyboardShortcutsProvider>
    </BaseProvider>
   </StyletronProvider>
  ```

  - *KEYBOARD_SHORTCUTS* - a list of shortcuts. It can be empty array in case of undefined shortcuts
  - rest of the props are part of the setup DS library. [More details](https://git.epo.org/design-system/ds_epoDesignSystemComponents/blob/develop/packages/lib-epods-react-components/src/Lib/KeyboardShortcuts/how-to-use.md) about how to setup the keyboard library
- *onClickKeyboardShortcut* `(event: MouseEvent) => void` - click event for keyboard shortcuts button
- *settings* - `boolean` enables settings panel
- *onClickSettings* `(event: MouseEvent) => void` - click event for settigns panel
- *help* `boolean` - enables help panel
- *onClickHelp* `(event: MouseEvent) => void` - click event for help panel
- *globalNavigation* `boolean` - enables global navigation (switches between multiple project under the same host)
- *onClickGlobalNavigation* `(event: MouseEvent) => void` - click event for global navigation panel
- *username* `string` - displays the username
- *onClickAvatar* `(event: MouseEvent) => void` - click event for avatar
- *zIndex* `number` - zIndex of the header
- *backgroundColor* `string` - background color of the header
- *className* `string` - custom classname of header
- *loggedInUser* `UserData` - object with the following keys

  ```js
  UserData {
   userId: string;
   userName: string;
   allProjects: string[];
   highlightedProjects: string[];
  }
  ```
