
# &lt;epo-tooltip&gt;


**Review**

&lt;epo-tooltip&gt; is a Web Component providing an accessible tooltip with the EPO style, part of the EPO Web Components.

**Demos**

![](./tooltip.png)

**Usage:**

```javascript
    <epo-tooltip
        id="tltest"
        content="Tooltips display short messages"
        position="top"
        icon-before="android"
    >
        Tooltips provide additional information uponhover or click. They often
        include contextual helper text to guide the user through the
        experience or provide more detail. Tooltips in Base have no arrow
        indicator and can be placed around any point of an object. Motion
        helps to reinforce its origin position.
    </epo-tooltip>
    <hr />
    <epo-tooltip
        content="Tooltips display short messages"
        position="bottom"
    >
        Tooltips provide additional information upon hover or click. They
        often include contextual helper text to guide the user through the
        experience orprovide more detail. Tooltips in Base have no arrow
        indicator and can be placed around any point ofan object. Motion helps
        to reinforce its origin position.
    </epo-tooltip>
```

**API:**

- Tooltip:


| Property    |         Description          |  Type  |
|-------------|:----------------------------:|:------:|
| content     |   Links to previuous pages   | string |
| icon-before |     Icon before the text     | string |
| icon-after  |     Icon before the text     | string |
| position    | Position where tooltip apear | string |

| Children    |  Description  |
|-------------|:-------------:|
| textContent | Text to hover |