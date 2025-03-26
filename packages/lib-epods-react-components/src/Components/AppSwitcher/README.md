# AppSwitcher
The app switcher is a component that allows the user to see and navigate between EPO applications displayed in an ordered manner. There is a set of [default applications](#applications-displayed), but it can be overwritten if necessary.

## Props
The `AppSwitcher` has the following props:
```ts
interface AppSwitcherProps {
	/**
	 * Enables drag and drop for the app switcher
	 */
	isDraggable?: boolean;
	/**
	 * Z-index for the overlay while dragging
	 * This Z-index should be higher than the container of the component
	 */
	dragOverlayZIndex?: number;
	/**
	 * Enables AppSwitcher position persistency
	 * Will store the positioning of the drag & drop into LocalStorage
	 */
	hasLocalStoragePersistency?: boolean;
	/**
	 * Key name for LocalStorage persistency
	 */
	localStorageKey?: string;
	/**
	 * List of applications to be displayed on the AppSwitcher
	 * Populating this prop will remove the default applications
	 */
	applications?: ProjectData[];
	/**
	 * Map of icons to display in applications
	 * Add this map if the icon for your applications is not within the DS
	 */
	iconography?: Record<string, string>;
	/**
	 * Event triggered once a drag and drop is finished.
	 * Updated state of the ProjectData (Order of the applications)
	 */
	onStateChange?: (projectData: ProjectData[]) => any;
	/**
	 * Event handlers interface for the AppCard component.
	 *
	 * Used to pass custom event handlers (for the analytic purpose) with the addition of the `id` of the card as the second argument. 
	 * @template T - The type of the element for which events are assigned (default is `HTMLAnchorElement`).
	 * @template Y - A limited list of events allowed for handling (default is `CardEventType`).
	 *
	 * Example usage:
	 * ```ts
	 * const handlers: IHandlers = {
	 *   eventHandlers: {
	 *     onClick: (event, id) => console.log(`Clicked card ${id}`, event),
	 *     onKeyDown: (event, id) => console.log(`Key pressed on card ${id}`, event),
	 *     onTouchStart: (event, id) => console.log(`Touched card ${id}`, event),
	 *   }
	 * };
	 * ```
	 */
   	eventHandlers?: IEventHandlers<HTMLAnchorElement, CardEventType>;
}
```
```ts
type TIconSource = 'SVG' | 'ICON';

interface ProjectData {
	/**
	 * Unique identifier for the project
	 */
	id: string | number;
	/**
	 * Name of the project (Label to be displayed)
	 */
	label: string;
	/**
	 * Icon name associated with the project
	 */
	icon: string;
	/**
	 * Type of the icon source ('SVG' | 'ICON')
	 */
	iconSource: TIconSource;
	/**
	 * URL associated with the project
	 */
	url: string;
}
```

## Applications displayed

```ts
 const EPO_APPS: ProjectData[] = [
	{
		id: `Ansera`,
		label: 'Ansera',
		icon: 'ansera_logo',
		url: 'https://batavia.internal.epo.org/ansera/app/#/application/',
		iconSource: 'ICON',
	},
	{
		id: `Classera`,
		label: 'Classera',
		icon: 'classera_logo',
		url: 'https://batavia.internal.epo.org/ansera/app/?app-mode=classification#/application/',
		iconSource: 'ICON',
	},
	{
		id: `Clasma`,
		label: 'CLASMA',
		icon: 'CLASMA_logo',
		url: 'http://awm-service.internal.epo.org/#/',
		iconSource: 'ICON',
	},

	{
		id: `Added_matter_check`,
		label: 'Added matter check',
		icon: 'added_matter_check',
		url: 'https://batavia.internal.epo.org/123check/123check-ui-master/',
		iconSource: 'ICON',
	},
	{
		id: `DFR`,
		label: 'DFR',
		icon: 'dfr',
		url: 'https://batavia.internal.epo.org/digital-file-repository/digital-file-repository-frontend-prod/',
		iconSource: 'ICON',
	},
	{
		id: `OPUS`,
		label: 'OPUS',
		icon: 'OPUS_logo',
		url: 'https://batavia.internal.epo.org/process-engine-platform/registration-panel-front-prod/',
		iconSource: 'ICON',
	},
	{
		id: `Task_manager`,
		label: 'Task manager',
		icon: 'task_management_logo',
		url: 'https://batavia.internal.epo.org/inbox-prod/inbox/tasks',
		iconSource: 'ICON',
	},
	{
		id: `Dossier_portfolio`,
		label: 'Dossier portfolio',
		icon: 'dossier_portfolio_logo',
		url: 'https://batavia.internal.epo.org/inbox-prod/inbox/dossier-portfolio',
		iconSource: 'ICON',
	},
	{
		id: `Service_desk`,
		label: 'Service desk',
		icon: `EPOServicePortalLogo`,
		url: 'https://epoprod.service-now.com/sp',
		iconSource: 'SVG',
	},
];
```

## Persistency
The `AppSwitcher`'s order can be persisted within the browser's `LocalStorage`, this way the data can be shared across all applications that use the component. The data is updated upon _drag end_, and the same action will trigger `onStateChange` event.

Note that changing browser, PC, or otherwise any action that cleans or changes the `LocalStorage` will make the `AppSwitcher`'s APPs reset to their original order.

It is needed to opt in into this persistency and it's recommended to implement it in the Back-end For Front-end (BFF).

## What's next? 
Possible future improvements for the component will be listed here, this is not a roadmap, nor the improvements are limited to this list. This is simply to document possible _next steps_ for the `AppSwitcher`.

### BFF open discussion

In the following sections we will showcase the benefits of having a back-end integration with the `AppSwitcher`. There will be mentions of a `BFF` as a "middleware" between the Front-end and the API. This `BFF` would be in charge of managing the authentication & processing the data to and from the Front-end. There's a need to have a discussion to see if it is worth to have this piece for the `AppSwitcher`'s case, or it can be worked without it.

### Back-End integration

Setting up some kind of back-end service/API for the `AppSwitcher` looks enticing for the following reasons:

- Having some centralized service to store the applications to be displayed into the component, makes much more sense that having a hardcoded file within the DS project. It is more scalable and easy to maintain than a constant within the DS project.
- Instead of using `LocalStorage`, having a service the component can retrieve the specific user data from, solves the issues we have with the solution implemented at the moment. Using `LocalStorage` or another caching mechanism and calling the API just to verify the data. It also allows the component to notice if the list of applications has changed in the backend.
- If we have a number of applications, not all users might be interested or allowed to access them. Filtering the applications the user can see by role, or other valid metrics, can be done on a `BFF` thus bypassing authentication issues of calling EPO services directly from the Front-end.

After consulting `Simon Eastwood` & `Enrique Medina Montenegro` it seems that using the [_UserPreferences_ API](https://git.epo.org/cloud-native-engineering/common-microservices-docs/wiki/User-Preferences) to store the available apps and the specific user setup is the way to go. Also, to retrieve the roles and match it with the users, we could use the [_UserSecurity_ API](https://git.epo.org/cloud-native-engineering/common-microservices-docs/wiki/User-Security). 

#### User Preference
As stated in the documentation: _This microservice provides an API for applications to support their management of preferences/settings by user._ The `AppSwitcher` would use this service for two purposes:
1) Store all the applications, similar to the object `EPO_DATA`.
2) Store the user preferences. Meaning apps to display and which order to be displayed.

To use this service we need an _Authorization token_, this token will have an scope that will determine what is he allowed to access within the API. If the _token scope_ does not match the _audience_ of the application within the service, the call will get *403 Forbidden* as a response. This is one of the points to have a DS specific `BFF`, if not we would need to duplicate the user preferences of the AppSwitcher for all the applications.

The application created to test this approach is _app-switcher-inbox_ and it needs the token to have _https://beagle.internal.epo.org/inbox/oidc_ as scope to allow access.

To see the preference with all the data, make a `GET` request to the _api/applications/app-switcher-inbox/preferences/3601_ in **INTG** environment.

For further endpoint documentation: [Swagger](https://endurance.internal.epo.org/user-management/userprefs-service-intg/api/webjars/swagger-ui/index.html?configUrl=/user-management/userprefs-service-intg/api/docs/swagger-config)

#### User Security 
As stated in the documentation: _This microservice provides an API for applications to fetch the profile and security concerns for a certain user. It is also know as the UserSec Profile service._ This API would be used to retrieve the roles from the user and filtering the applications that its role can see & use.

For further endpoint documentation: [Swagger](https://batavia.internal.epo.org/user-management/usersec-service-prod/swagger-ui/index.html)
