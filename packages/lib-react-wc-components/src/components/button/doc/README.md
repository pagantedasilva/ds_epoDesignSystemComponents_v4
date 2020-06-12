# &lt;epo-button&gt;


**Review**

&lt;epo-button&gt; is a Web Component providing an accessible epo-button with the EPO style, part of the EPO Web Components.

**Demos**

![](./button.png)

**Usage:**

```javascript

    <epo-button id="btn_ds" theme="large primary">Primary</epo-button>
    <epo-button theme="normal secondary">secondary</epo-button>
    <epo-button theme="small tertiary">minimal</epo-button>
    
    <epo-button  theme="normal primary" loading>Loading</epo-button>
    <epo-button  theme="normal primary" selected>Selected</epo-button>
    <epo-button  theme="normal primary" disabled>Disabled</epo-button>
```

**API:**


| Attributes |            Description            |    Type |
|------------|:---------------------------------:|--------:|
| onClick    |           Event onClick           |   event |
| tooltip    |         Content of toolip         |     Obj |
| isLoading  |           Loading icon            | Boolean |
| isSelected | If true change to selected button | Boolean |
| iconBefore |         icon before text          |  string |
| iconAfter  |          icon after text          |  string |
| text       |           text content            |  string |

| Properties  |                       Description                        |    Type |
|-------------|:--------------------------------------------------------:|--------:|
| theme       | (small, normal, large) && (primary, secondary, tertiary) |  string |
| is-loading  |                       Loading icon                       | Boolean |
| is-selected |            If true change to selected button             | Boolean |
| disabled    |                     disabled button                      | Boolean |
| icon-before |                     icon before text                     |  string |
| icon-after  |                     icon after text                      |  string |
| text        |                       text content                       |  string |

 - tooltip obj.

| Property |               Description                |   Type |
|----------|:----------------------------------------:|-------:|
| content  |               Text content               | string |
| position | Position (top, right ,auto, left, right) | string |

