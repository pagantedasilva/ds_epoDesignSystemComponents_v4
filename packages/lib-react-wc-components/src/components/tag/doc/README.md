# &lt;epo-tag&gt;

**Review**

&lt;epo-tag&gt; is a Web Component providing an accessible Tag with the EPO style, part of the EPO Web Components.

**Demos**

![](./tag.png)

**Usage:**

```javascript
    <epo-tag id="tag0" type="light" closeable> neutral</epo-tag>
    <epo-tag type="solid" closeable> neutral</epo-tag>
    <epo-tag type="outlined" closeable> neutral</epo-tag>
    <br />
    <h2>Non-closeable</h2>
    <hr />
    <epo-tag id="tag1" type="light">neutral</epo-tag>
    <epo-tag id="tag2" type="solid">neutral</epo-tag>
    <epo-tag id="tag3" type="outlined"> neutral</epo-tag>
    <br />
    <h2>Red Badges</h2>
    <hr />
    <epo-tag id="tag4" type="solid" number-red="true">5</epo-tag>
    <epo-tag id="tag5" type="solid" number-red="true">20</epo-tag>
    <epo-tag id="tag6" type="solid" number-red="true">100</epo-tag>
    <h2>Green Badges</h2>
    <hr />
    <epo-tag id="tag7" type="solid" number-green="true">5</epo-tag>
    <epo-tag id="tag8" type="solid" number-green="true">20</epo-tag>
    <epo-tag id="tag9" type="solid" number-green="true">100</epo-tag>
```

**API:**

| Attributes    |      Description       |  Type   |
|---------------|:----------------------:|:-------:|
| kind          |        Tag kind        | string  |
| type          |      Tag variant       | string  |
| closeable     |     Tag closeable      | boolean |
| number        |       Number tag       | boolean |
| numberGreen   |  Background red color  | boolean |
| numberRed     | Background green color | boolean |
| onClick       |     Event funtion      |   any   |
| onActionClick |     Event funtion      |   any   |

| Property     |          Description           |  Type   |
|--------------|:------------------------------:|:-------:|
| closeable    | Tag closeable (default: false) | boolean |
| number-green |      Background red color      | boolean |
| number-red   |     Background green color     | boolean |
| text         |        text  of the tag        | string  |


| Children | Description |
|----------|:-----------:|
| text     |  Tag Text   |