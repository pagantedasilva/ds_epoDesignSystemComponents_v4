# &lt;Breadcrumbs&gt;


**Review**

&lt;Breadcrumbs&gt; is a React Component providing an accessible Breadcrumbs with the EPO style, part of the EPO React Components.

**Demos**

![](./breadcrumbs.png)

**Usage:**

```javascript
    const values = [
        { label: "Link one", url: 'https://www.wikipedia.org' },
        { label: "Link two", url: '#' },
        { label: "Link three", url: '#' }
    ];
    const items = values.map((item, key) =>
        <Link {...item}></Link>
    );


    <Breadcrumbs>
        {items}
        <span>Current</span>
    </Breadcrumbs>
    <Breadcrumbs>
        <Link url="#parent" iconBefore="home"></Link>
        <Link url="#parent">Link 002</Link>
        <span>Current</span>
    </Breadcrumbs>
```

**API:**

- Option 1:

|  Child  |          Description           |
|---------|:------------------------------:|
| Link |    Links to previuous pages    |
| span    |          Current page          |


- Option 2:

| Property |      Description      |        Type |
|----------|:---------------------:|------------:|
| items    | An array of menuitems | objects [ ] |

    - object type 1 (optional) :

| Property |                        Description                         |   Type |
|----------|:----------------------------------------------------------:|-------:|
| home     | The url or path which the menuitem should act as a link to | string |

    - object type 2:

| Property |                        Description                         |   Type |
|----------|:----------------------------------------------------------:|-------:|
| label    |     The text to appear within the breadcrumb as a link     | string |
| url      | The url or path which the menuitem should act as a link to | string |