# &lt;Drawer&gt;


**Review**

&lt;Drawer&gt; is a React Component providing an accessible Drawer with the EPO style, part of the EPO React Components.

**Demos**

![](./drawer.png)

**Usage:**

```javascript
    
      <EpoButton
        onClick={() => setIsOpen({ ...isOpen, ["left"]: true })}
      >
        Open Drawer on left
      </EpoButton> &nbsp;
      <Drawer
        onClose={() => close("left")}
        isOpen={isOpen["left"]}
        position={"left"}
      >
        Side Panel Header
        <hr />
        Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare
        faucibus ex, non facilisis nisl. Maecenas aliquet mauris ut tempus.
      </Drawer>
```

**API:**

| Property |                                  Description                                  |  Type   |
|----------|:-----------------------------------------------------------------------------:|:-------:|
| position | Window side from which the drawer originates from. (left, right, top, bottom) | string  |
| isOpen   |                       Determines if the drawer is open.                       | boolean |
| onClose  |             A callback that is invoked when the modal will close.             |  Event  |
| size     |                           Defines the modal size ()                           | string  |


| Child |     Description     |
|-------|:-------------------:|
| any   | Drawer body content |
