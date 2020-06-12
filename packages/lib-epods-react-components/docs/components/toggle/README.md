# &lt;Toggle&gt;

**Review**

&lt;Toggle&gt; is a React Component providing an accessible Toggle with the EPO style, part of the EPO React Components.

**Demos**

![](./toggleUncheck.png)
![](./toggleCheck.png)

**Usage:**

```javascript
    <Toggle
        literalType='yesno'
        checked={checkboxes[0]}
        onChange={ (e: { currentTarget: { checked: boolean; }; }) => {
            const nextCheckboxes = [...checkboxes];
            nextCheckboxes[0] = e.currentTarget.checked;
            setCheckboxes(nextCheckboxes);
        }}
    >Toggle Abled
    </Toggle>
    <Toggle
        literalType='yesno'
        disabled
        checked={checkboxes[0]}
        onChange={ (e: { currentTarget: { checked: boolean; }; }) => {
            const nextCheckboxes = [...checkboxes];
            nextCheckboxes[0] = !e.currentTarget.checked;
            setCheckboxes(nextCheckboxes);
        }}
    >Toggle Disabled 
    </Toggle>
    <Toggle
        literalType='onoff'
        checked={checkboxes[0]}
        onChange={ (e: { currentTarget: { checked: boolean; }; }) => {
            const nextCheckboxes = [...checkboxes];
            nextCheckboxes[0] = e.currentTarget.checked;
            setCheckboxes(nextCheckboxes);
        }}
    >Toggle Abled
    </Toggle>
    <Toggle
        literalType='onoff'
        disabled
        checked={checkboxes[0]}
        onChange={ (e: { currentTarget: { checked: boolean; }; }) => {
            const nextCheckboxes = [...checkboxes];
            nextCheckboxes[0] = !e.currentTarget.checked;
            setCheckboxes(nextCheckboxes);
        }}
    >Toggle Disabled 
    </Toggle>
```

**API:**

| Property    |     Description      |   Type   |
|-------------|:--------------------:|:--------:|
| literalType | Yes - No / On - Off  |  string  |
| disabled    |   Toggle disabled    | boolean  |
| checked     | Is check the toggle? | boolean  |
| onChange    | Change toggle state  | function |


| Children | Description |
|----------|:-----------:|
| text     | Toggle Text |