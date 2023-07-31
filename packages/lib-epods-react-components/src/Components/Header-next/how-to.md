# How to use

### Import the component

```js
import { Header} from '@epo/epods-react-components/lib/Components/Header-next';
```

### Basic usage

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
/>
```
	`hamburgerMenu` - enables the hamburger menu
	`epoLogo` - internal project logo
	`neutralLogo` - neutral project logo 
	`productName` - project name
	`leftLayout` - left side of the header component
  `rightLayout` - left side of the header component
	`size` - only default, compact and large sizes are accepted
	`epoLogoSrcPath` - path to image logo. Skip epoLogo/neutralLogo when it is set
	`epoLogoTargetUrl` - target url for logo
	`onHamburgerMenu` - click event for hamburger menu
	`onClickEpoLogo` - click event for EPO Logo menu
	`onClickProductName` - click event for product name
	`search` - enables the input search 
	`onSearchType` - change event for search input
	`searchButton` - enables search button
	`onClickSearchButton` - click event for search button
	`languageSelector` - enables language dropdown
	`onClickLanguageSelector` - click event when language is clicked
	`keyboardShortcut` - enables the keyboard shorcuts panel
	`onClickKeyboardShortcut` - click event for keyboard shortcuts button
	`settings` - enables settings panel 
	`onClickSettings` - click event for settigns panel
	`help` - enables help panel
	`onClickHelp` - click event for help panel
	`globalNavigation` - enables global navigation (switches between multiple project under the same host)
	`onClickGlobalNavigation` - click event for global navigation panel
	`username` - displays the username
	`onClickAvatar` - click event for avatar
