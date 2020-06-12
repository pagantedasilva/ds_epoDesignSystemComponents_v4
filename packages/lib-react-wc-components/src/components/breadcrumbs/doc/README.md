
# &lt;epo-breadcrumbs&gt;


**Review**

&lt;epo-breadcrumbs&gt; is a Web Component providing an accessible Breadcrumbs with the EPO style, part of the EPO Web Components.

**Demos**

![](./breadcrumbs.png)

**Usage:**

```javascript

    <epo-breadcrumbs id="br1"></epo-breadcrumbs>
    <epo-breadcrumbs id="br2"></epo-breadcrumbs>

<script>

    document.getElementById('br1').items = [
        { label: "Parent page", url: 'https://www.wikipedia.org' },
        { label: "Sub-partent page", url: '#' },
        { label: "Current page", url: '#' }
    ];

    document.getElementById('br2').items = [
        { home: "#parent" },
        { label: "Parent page", url: 'https://www.wikipedia.org' },
        { label: "Sub-partent page", url: '#' },
        { label: "Current page", url: '#' }
    ];

</script>

```

**API:**

- Breadcrumbs:

| Attribute |      Description      |        Type |
|-----------|:---------------------:|------------:|
| items     | An array of menuitems | objects [ ] |

- object type 1 (optional) :

| Property |                        Description                         |   Type |
|----------|:----------------------------------------------------------:|-------:|
| home     | The url or path which the menuitem should act as a link to | string |

- object type 2:

| Property |                        Description                         |   Type |
|----------|:----------------------------------------------------------:|-------:|
| label    |     The text to appear within the breadcrumb as a link     | string |
| url      | The url or path which the menuitem should act as a link to | string |