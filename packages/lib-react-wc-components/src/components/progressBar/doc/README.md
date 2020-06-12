# &lt;epo-progress-bar&gt;

**Review**

&lt;epo-progress-bar&gt; is a React Component providing an accessible ProgressBar with the EPO style, part of the EPO React Components.

**Demos**

![](./progressBar.png)

**Usage:**

```javascript
    <h2>ProgressBar</h2>
    <hr />
    <epo-progress-bar id="pr"></epo-progress-bar>
    <h3>Labeled</h3>
    <epo-progress-bar id="pr2" show-label></epo-progress-bar>
    <epo-progress-bar id="pr3" show-label></epo-progress-bar>

    <h3>Custom</h3>
    <epo-progress-bar id="pr4" bar-type="custom"></epo-progress-bar>
```

**API:**

| Attributes         |                  Description                   |   Type    |
|--------------------|:----------------------------------------------:|:---------:|
| getProgressLabel   |   Can be used to show the progress bar label   |    obj    |
| showLabel          |   Can be used to show the progress bar label   |  boolean  |
| barType            |  For the custom style (valid value: "custom")  |  String   |

| Property           |                  Description                   |   Type    |
| ------------------ | :--------------------------------------------: | :-------: |
| value              |          Progess bar value attribute           |  number   |
| max                |   Can be used to set a custom success value    |  number   |
| show-label         |   Can be used to show the progress bar label   |  boolean  |
| bar-type           |  For the custom style (valid value: "custom")  |  String   |

