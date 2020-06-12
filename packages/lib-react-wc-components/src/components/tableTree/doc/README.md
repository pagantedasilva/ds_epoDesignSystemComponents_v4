# &lt;epo-table-tree&gt;

**Review**

&lt;epo-table-tree&gt; is a Web Component providing an accessible Tree View with the EPO style, part of the EPO Web Components.

**Demos**

![](./tabletree.png)

**Usage:**

```javascript

<epo-table-tree id="table-tree" overflowX="auto"></epo-table-tree>

<script>
document.getElementById("table-tree").headers = {
        items: ["name", "number", "tag"],
        labels: ["Names", "Current status", "TAG"],
        sizes: "200px calc(100% - 250px) 50px"
      };

  document.getElementById("table-tree").data = [
    {
      name: "F23Q1/00",
      number: "100",
      items: [
        {
          name: "Search",
          number: "58",
          items: []
        },
        {
          name: "History",
          number: "65",
          items: [
            {
              name: "Non unity",
              number: "100",
              items: []
            },
            {
              name: "Other",
              number: "44",
              items: []
            }
          ]
        }
      ]
    },
    {
      name: "F23R2/00",
      number: "98",
      items: []
    },
    {
      name: "F23Q2/00",
      number: "1050",
      items: []
    },
    {
      name: "F23R1/00",
      number: "55",
      items: [
        {
          name: "Search",
          number: "45",
          items: []
        },
        {
          name: "History",
          number: "100",
          items: []
        }
      ]
    }
  ];
</script>
```

**API:**

| attributes |             Description             |  Type  |
|------------|:-----------------------------------:|:------:|
| headers    | Header object(items, labels, sizes) | object |
| data       |       Objet with data content       | object |
| overflowX  |        Setup overflow style         | string |



