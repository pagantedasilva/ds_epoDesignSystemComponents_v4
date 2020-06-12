# &lt;epo-drawer&gt;


**Review**

&lt;epo-drawer&gt; is a Web Component providing an accessible Drawer with the EPO style, part of the EPO React Components.

**Demos**

![](./drawer.png)

**Usage:**

```javascript
    <epo-drawer id="dr">
        <h2>Slider Overrides Usage</h2>
        <div>
            <epo-slider id="sl-internal"></epo-slider>
        </div>
        <hr />
        <h2>Progress Bar</h2>
        <epo-progress-bar id="pr-internal"></epo-progress-bar>
    </epo-drawer>

<script>

    document.getElementById('dr').anchor = "top"
    document.getElementById('dr').isOpen = false;
    document.getElementById('dr').onClose = () => document.getElementById('dr').isOpen = false;
    
</script>
```

**API:**

| Attributes |                      Description                      |  Type   |
|------------|:-----------------------------------------------------:|:-------:|
| isOpen     |           Determines if the drawer is open.           | boolean |
| onClose    | A callback that is invoked when the modal will close. |  Event  |


| Attributes |                                  Description                                  |  Type   |
|------------|:-----------------------------------------------------------------------------:|:-------:|
| is-open    |         Determines if the drawer is open (Equivalent to attr. isOpen)         | boolean |
| position   | Window side from which the drawer originates from. (left, right, top, bottom) | string  |
| size       |                         Defines the modal size (full)                         | string  |



| Child |     Description     |
|-------|:-------------------:|
| any   | Drawer body content |
