# &lt;Tag&gt;

**Review**

&lt;Tag&gt; is a React Component providing an accessible Tag with the EPO style, part of the EPO React Components.

**Demos**

![](./tag.png)

**Usage:**

```javascript
    <Tag type="light"
            onClick={() => alert("click")}
            onActionClick={() => alert("action click")}>
        neutral
    </Tag>
    <Tag type="solid"
            onClick={() => alert("click")}
            onActionClick={() => alert("action click")}>
        neutral
    </Tag>
    <Tag type="outlined"
            onClick={() => alert("click")}
            onActionClick={() => alert("action click")}>
        neutral
    </Tag>
    <Tag closeable={false} type="light">
        neutral
    </Tag>
    <Tag closeable={false} type="solid">
        neutral
    </Tag>
    <Tag closeable={false} type="outlined">
        neutral
    </Tag>
    <br />
    <Tag closeable={false} type="solid" numberRed>5</Tag>
    <Tag closeable={false} type="solid" numberRed>20</Tag>
    <Tag closeable={false} type="solid" numberRed>100</Tag>
    <Tag closeable={false} type="solid" numberGreen>5</Tag>
    <Tag closeable={false} type="solid" numberGreen>20</Tag>
    <Tag closeable={false} type="solid" numberGreen>100</Tag>
```

**API:**

| Property      |  Description  |   Type   |
|---------------|:-------------:|:--------:|
| kind          |   Tag kind    |  string  |
| type          |  Tag variant  |  string  |
| closeable     | Tag closeable | boolean  |
| number        |  Number tag   | boolean  |
| onClick       | Event funtion | function |
| onActionClick | Event funtion | function |
| numberGreen   |   Color red   | boolean  |
| numberRed     |  Color green  | boolean  |

| Children | Description |
|----------|:-----------:|
| text     |  Tag Text   |