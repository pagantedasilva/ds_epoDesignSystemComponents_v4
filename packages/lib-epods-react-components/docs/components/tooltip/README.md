# &lt;Tooltip&gt;


**Review**

&lt;Tooltip&gt; is a React Component providing an accessible Tooltip with the EPO style, part of the EPO React Components.

**Demos**

![](./tooltip.png)

**Usage:**

```javascript
  <Tooltip
        iconBefore="warning"
        iconAfter="warning"
        content="Hello, there!"
        position="left"
      >
        <span>Hover this item</span>
      </Tooltip>
      <Tooltip content="Hello, there!" position="right">
        <span>Hover this item</span>
      </Tooltip>
      <hr />
      <div style={{ margin: "10px 10px", width: "300px" }}>
        <Tooltip content="Tooltips display short messages" position="bottom">
          <div>
            Tooltips provide additional information upon hover or click. They
            often include contextual helper text to guide the user through the
            experience or provide more detail. Tooltips in Base have no arrow
            indicator and can be placed around any point of an object. Motion
            helps to reinforce its origin position.
          </div>
        </Tooltip>
```

**API:**

| Property   |         Description          |  Type  |
|------------|:----------------------------:|:------:|
| content    |   Content of the component   | string |
| iconBefore |     Icon before the text     | string |
| iconAfter  |     Icon before the text     | string |
| position   | Position where tooltip apear | string |


| Children |  Description  |
|----------|:-------------:|
| span     | Span to hover |
| text     | Text to hover |