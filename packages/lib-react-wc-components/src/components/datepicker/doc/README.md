# &lt;epo-datepicker&gt;


**Review**

&lt;epo-datepicker&gt; is a Web Component providing an accessible epo-datepicker with the EPO style, part of the EPO React Components.

**Demos**

![](./datepicker.png)

**Usage:**

```javascript

    <epo-datepicker />
    <epo-datepicker disabled/>
    <epo-datepicker size="small"/>

```

**API:**


| Attributes      |                            Description                            |    Type |
|-----------------|:-----------------------------------------------------------------:|--------:|
| value           |                Date or range of dates [date,date]                 |  Date[] |
| minDate         |                             Min Date                              |    Date |
| maxDate         |                             Max date                              |    Date |
| onChange        |                           Loading icon                            |   Event |
| timeSelectEnd   |  Determines if TimePicker component will be enabled for end time  | Boolean |
| timeSelectStart | Determines if TimePicker component will be enabled for start time | Boolean |

| Properties        |                            Description                            |    Type |
|-------------------|:-----------------------------------------------------------------:|--------:|
| size              |                      (small, normal, large)                       |  string |
| disabled          |                      Disabled epo-datepicker                      | Boolean |
| range             |           Defines if a range of dates can be selected.            | Boolean |
| positive          |                             positive                              | Boolean |
| error             |                 Renders component in error state.                 | Boolean |
| time-select-end   |  Determines if TimePicker component will be enabled for end time  | Boolean |
| time-select-start | Determines if TimePicker component will be enabled for start time | Boolean |
| label             |                      Label of the component                       |  string |
| required          |                          Required field                           | boolean |




 