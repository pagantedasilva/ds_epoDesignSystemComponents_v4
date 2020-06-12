
# &lt;epo-link&gt;


**Review**

&lt;epo-link&gt; is a Web Component providing an accessible Link with the EPO style, part of the EPO Web Components.

**Demos**

![](./epoLink.png)

**Usage:**

```javascript

<epo-link url="#parent">Basic Link</epo-link>
<epo-link url="#parent">Hover Link</epo-link>

```

**API:**


| Attribute  |         Description         |   Type   |
|------------|:---------------------------:|:--------:|
| tooltip    |       Tooltip content       |   obj    |
| onCLick    | Event dispathed after click | function |
| iconBefore |    Icon before the text     |  string  |
| iconAfter  |    Icon before the text     |  string  |

| Property    |     Description      |  Type  |
|-------------|:--------------------:|:------:|
| url         |    Links to pages    | string |
| icon-before | Icon before the text | string |
| icon-after  | Icon before the text | string |
| label       |      Link text       | string |

