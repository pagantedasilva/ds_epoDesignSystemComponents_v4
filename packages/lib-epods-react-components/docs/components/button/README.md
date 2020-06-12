# &lt;Button&gt;


**Review**

&lt;Button&gt; is a React Component providing an accessible Button with the EPO style, part of the EPO React Components.

**Demos**

![](./button.png)

**Usage:**

```javascript

      <Button
        theme="large primary"
        onClick={() => console.log("click")}
        aria-label="this is aria label"
        tooltip={tooltip}
      >
        Tooltip
      </Button>
      <Button
        theme="small primary"
        onClick={() => console.log("click")}
        aria-label="this is aria label"
      >
        Primary
      </Button>
      <Button theme="normal secondary" onClick={() => console.log("click")}>
        secondary
      </Button>
      <Button theme="large tertiary" onClick={() => console.log("click")}>
        minimal
      </Button>
      <Button kind="primary" onClick={() => console.log("click")}>
        <Icon icon="warning" for="button" />
        Primary
      </Button>
        const tooltip = {
            content: "Hello, there!",
            position: "right"
        };
```

**API:**


| Property   |                       Description                        |                Type |
|------------|:--------------------------------------------------------:|--------------------:|
| theme      | (small, normal, large) && (primary, secondary, tertiary) |              string |
| onClick    |                      Event onClick                       |               event |
| aria-label |                     Accesible label                      |              string |
| tooltip    |                    Content of toolip                     |                 Obj |
| isLoading  |                       Loading icon                       |             Boolean |
| isSelected |            If true change to selected button             |             Boolean |
| disabled   |                     disabled button                      |             Boolean |
| Icon       |                           icon                           | React EPO component |
| iconBefore |                     Icon before text                     |              string |
| iconAfter  |                     Icon after text                      |              string |
| text       |                       Text content                       |              string |
 - tooltip obj.

| Property |               Description                |   Type |
|----------|:----------------------------------------:|-------:|
| content  |               Text content               | string |
| position | Position (top, right ,auto, left, right) | string |

