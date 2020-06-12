# &lt;SideBar&gt;


**Review**

&lt;SideBar&gt; is a React Component providing an accessible Side Bar with the EPO style, part of the EPO React Components.

**Demos**
![](./stepper.png)![](./sidebarExpanded.png)


**Usage:**

```javascript
	const users = [
		{ name: 'search', label: 'Dosier search', icon: 'assessment' },
		{ name: 'notifications', label: 'Notifications', icon: 'menu' },
		{
			itemsGroup: [
				{ name: 'dosier', label: 'Dosier search', icon: 'assessment' },
				{ name: 'events', label: 'Events', icon: 'search' },
			],
		},
		{ name: 'folder', label: 'Dosier search', icon: 'folder' },
		{ name: 'oustanding', label: 'Outstanding', icon: 'extension' },
	];


	<SideBar items={users} />

```

**API:**


| Property       |                                                      Description                                                      |       Type |
|----------------|:---------------------------------------------------------------------------------------------------------------------:|-----------:|
| item           |                                                    *Array of items                                                    | objects [] |
| title          |                                               The title of the sidebar                                                |     string |
| name           |                                                The name of the sidebar                                                |     string |
| isExpanded     |                                     If it is true the sidebar changes to expanded                                     |    Boolean |
| widthExpanded  |                                   The percentage of the parent container to be used                                   |     string |
| alignItems     |                     The alignment of the elements when the sidebar is expanded (default "right")                      |     string |
| collapseButton |                                    If it is false the collapsed button disappears                                     |    Boolean |
| scrollable     | If the main container is too small to show all the elements, the component adds a scroll bar (the tooltips disappear) |    Boolean |
| itemSelected   |                                               The name of selected item                                               |     string |



- Items:

| Property   |                 Description                  |       Type |
|------------|:--------------------------------------------:|-----------:|
| name       |             The name of the item             |     string |
| label      |            The label of the item             |     string |
| url        |                The url of the                |     string |
| icon       |             The icon of the item             |     string |
| action     |       The asociated action to the Item       | function() |
| itemsGroup | Sub-element group (delimited with separator) |  Items [ ] |
| tooltip    |               The tooltip text               |     string |

