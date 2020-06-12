# &lt;Input&gt;

**Review**

&lt;Input&gt; is a React Component providing an accessible Input with the EPO style, part of the EPO React Components.

**Demos**

![](./input.png)

**Usage:**

```javascript
    <Input  name="inputB" placeholder="Placeholder"  />
    <Input  name="inputC" value="value" />
    <Input  name="inputD" placeholder="Input in an error state" error errorMessage="Error message" />
    <Input  name="inputE" placeholder="Input in an positive state" positive />
    <Input  name="inputF" placeholder="Disabled Input" disabled />
```

**API:**

| Property     |                                Description                                 |   Type   |
|--------------|:--------------------------------------------------------------------------:|:--------:|
| placeholder  |                                Default text                                |  string  |
| tooltip      |                           Content of the tooltip                           |   obj    |
| label        |                                Input label                                 |  string  |
| caption      |                               Input Caption                                |  string  |
| value        |                           Input value attribute.                           |  string  |
| onChange     |                    Called when input value is changed.                     | function |
| size         |         Renders component in provided size (default/compact,large)         |  string  |
| positive     |                    Renders component in positive state.                    | boolean  |
| error        |                     Renders component in error state.                      | boolean  |
| errorMessage |                               Error message                                |  string  |
| disabled     |                    Renders component in disabled state                     | boolean  |
| iconBefore   |                         Icon rendered after value                          |  string  |
| iconAfter    |                        Icon rendered begfore value                         |  string  |
| required     |                       If true, the value is required                       | boolean  |
| clearable    | If true, adds a clear value icon button to the end of the input container. | boolean  |
| type         |                           Input type attribute.                            |  string  |
| name         |                           name of the component                            |  string  |



