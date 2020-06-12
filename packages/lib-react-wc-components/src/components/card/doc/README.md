# &lt;epo-card&gt;


**Review**

&lt;epo-card&gt; is a Web Component providing an accessible Card with the EPO style, part of the EPO Web Components.

**Demos**

![](./card.png)

**Usage:**

```javascript
<epo-card
    title="New Card template"
    icon="apps"
    image="https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg"
    action="Button text"
>
    Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare
    faucibus ex, non facilisis nisl
</epo-card>
```

**API:**


| Attr     |            Description             |     Type |
|----------|:----------------------------------:|---------:|
| children |              Content               |     HTML |
| onAction | Event triggered after button click | function |
| noMargin |    Boolean to setup the margin     |  boolean |

| Properties |         Description         |    Type |
|------------|:---------------------------:|--------:|
| image      |      Image of the card      |  string |
| title      |      title of the card      |  string |
| icon       |     Icon of the header      |  string |
| action     |     Text of the button      |  string |
| no-margin  | Boolean to setup the margin | boolean |


