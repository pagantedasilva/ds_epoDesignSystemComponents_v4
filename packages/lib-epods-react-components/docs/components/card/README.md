# &lt;Card&gt;


**Review**

&lt;Card&gt; is a React Component providing an accessible Card with the EPO style, part of the EPO React Components.

**Demos**

![](./card.png)

**Usage:**

```javascript
    <EpoCard title="New Styled Simple Card" icon="apps">
        {bodyText}
    </EpoCard>
    <EpoCard
        image="https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg"
        title="New Styled Complete Card"
        icon="menu"
        action="Click Here!"
        onAction={e => {
            console.log(e);
        }}
        >
        <p>
            {bodyText} {bodyText}
        </p>
    </EpoCard>
```

**API:**


| Property |            Description             |     Type |
|----------|:----------------------------------:|---------:|
| image    |         Image of the card          |   string |
| title    |         title of the card          |   string |
| icon     |         Icon of the header         |   string |
| children |              Content               |     HTML |
| action   |         Text of the button         |   string |
| onAction | Event triggered after button click | function |
| noMargin |    Boolean to setup the margin     |  boolean |

