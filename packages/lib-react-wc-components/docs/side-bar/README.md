# &lt;epo-side-bar&gt;


**Review**

&lt;epo-side-bar&gt; is a Web Component providing an accessible Side Bar with the EPO style, part of the EPO Web Components.

**Demos**
![](./stepper.png)![](./sidebarExpanded.png)


**Usage:**

```javascript
<epo-side-bar id="sideBar" title="Menu" is-expanded align-items="center"></epo-side-bar>



<script>
  const users = [
    { name: 'aa', label: 'Dosier search', icon: 'assessment' },
    { name: 'notifications', label: 'Notifications', icon: 'menu' },
    {
      itemsGroup: [
        { name: 'dosier', label: 'Dosier search', icon: 'assessment' },
        { name: 'events', label: 'Events', icon: 'search' },
      ],
    },
    { name: 'dd', label: 'Dosier search', icon: 'folder' },
    { name: 'oustanding', label: 'Outstanding', icon: 'extension' },
  ];
  
  document.getElementById('sideBar').items = users;
</script>
```

**API:**


| Property        |                                                      Description                                                      |    Type |
|-----------------|:---------------------------------------------------------------------------------------------------------------------:|--------:|
| title           |                                               The title of the sidebar                                                |  string |
| is-expanded     |                                     If it is true the sidebar changes to expanded                                     | Boolean |
| width-expanded  |                                   The percentage of the parent container to be used                                   |  string |
| align-items     |                     The alignment of the elements when the sidebar is expanded (default "right")                      |  string |
| collapse-button |                                    If it is false the collapsed button disappears                                     | Boolean |
| scrollable      | If the main container is too small to show all the elements, the component adds a scroll bar (the tooltips disappear) | Boolean |
| item-selected   |                                               The name of selected item                                               |  string |

| Attributes     |                                 Description                                  |       Type |
|----------------|:----------------------------------------------------------------------------:|-----------:|
| item           |                               *Array of items                                | objects [] |
| isExpanded     |                If it is true the sidebar changes to expanded                 |    Boolean |
| widthExpanded  |              The percentage of the parent container to be used               |     string |
| alignItems     | The alignment of the elements when the sidebar is expanded (default "right") |     string |
| collapseButton |                If it is false the collapsed button disappears                |    Boolean |
| itemSelected   |                          The name of selected item                           |     string |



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

