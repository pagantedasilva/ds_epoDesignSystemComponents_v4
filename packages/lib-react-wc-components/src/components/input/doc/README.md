# &lt;epo-input&gt;

**Review**

&lt;epo-input&gt; is a Web Component providing an accessible Input with the EPO style, part of the EPO Web Components.

**Demos**

![](./input.png)

**Usage:**

```javascript
    <epo-input  name="inputB" placeholder="Placeholder"></epo-input>
    <epo-input   name="inputC" value="value"></epo-input>
    <epo-input   name="inputD" placeholder="Input in an error state" error error-message="Error message"></epo-input>
    <epo-input   name="inputE" placeholder="Input in an positive state" positive></epo-input>
    <epo-input   name="inputF" placeholder="Disabled Input" disabled></epo-input>
```

**API:**

| Attributes   |             Description             |   Type   |
|--------------|:-----------------------------------:|:--------:|
| tooltip      |       Content of the tooltip        |   obj    |
| onChange     | Called when input value is changed. | function |
| iconBefore   |      Icon rendered after value      |  string  |
| iconAfter    |     Icon rendered begfore value     |  string  |
| errorMessage |            Error message            |  string  |

| Property      |                                Description                                 |  Type   |
|---------------|:--------------------------------------------------------------------------:|:-------:|
| placeholder   |                                Default text                                | string  |
| label         |                                Input label                                 | string  |
| caption       |                               Input Caption                                | string  |
| value         |                           Input value attribute.                           | string  |
| size          |         Renders component in provided size (default/compact,large)         | string  |
| positive      |                    Renders component in positive state.                    | boolean |
| error         |                     Renders component in error state.                      | boolean |
| error-message |                               Error message                                | string  |
| disabled      |                    Renders component in disabled state                     | boolean |
| icon-before   |                         Icon rendered after value                          | string  |
| icon-after    |                        Icon rendered begfore value                         | string  |
| required      |                       If true, the value is required                       | boolean |
| clearable     | If true, adds a clear value icon button to the end of the input container. | boolean |
| type          |                           Input type attribute.                            | string  |
| name          |                           name of the component                            | string  |



