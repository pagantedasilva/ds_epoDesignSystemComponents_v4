# &lt;Tabletree&gt;

**Review**

&lt;TableTree&gt; is a React Component providing an accessible Snackbar with the EPO style, part of the EPO React Components.

**Demos**

![](./tabletree.png)

**Usage:**

```javascript

const data =
[
  {
    name: 'F23Q1/00',
    number: '100',
    tag: (<Tag closeable={false} type="solid" numberRed>5</Tag>),
    items: [
      {
        name: 'Search',
        number: '100',
        tag: (<Tag closeable={false} type="solid" numberRed>5</Tag>),
        items: [],
      },
      {
        name: 'History',
        number: '100',
        tag: (<Tag closeable={false} type="solid" numberRed>8</Tag>),
        items: [
          {
            name: 'Non unity',
            number: '100',
            tag: (<Tag closeable={false} type="solid" numberRed>5</Tag>),
            items: [],
          },
          {
            name: 'Other',
            number: '100',
            tag: (<Tag closeable={false} type="solid" numberRed>2</Tag>),
            items: [],
          },
        ]
      }
    ]
  },
  {
    name: 'F23R2/00',
    number: '100',
    items:[]
  },
  {
    name: 'F23Q2/00',
    number: '100',
    tag: (<Tag closeable={false} type="solid" numberRed>5</Tag>),
    items:[]
  },
  {
    name: 'F23R1/00',
    number: '100',
    tag: (<Tag closeable={false} type="solid" numberRed>10</Tag>),
    items: [
      {
        name: 'Search',
        number: '100',
        tag: (<Tag closeable={false} type="solid" numberRed>5</Tag>),
        items: [],
      },
      {
        name: 'History',
        number: '100',
        items: [],
      }],
  }
];
<TableTree
    headers={{ items: ["name", "number", "tag"], labels: ["Names", "Current status", "TAG"], sizes: "200px calc(100% - 250px) 50px" }}
    data={data}
    overflowX="auto" />

```

**API:**

| Property  |             Description             |  Type   |
|-----------|:-----------------------------------:|:-------:|
| headers   | Header object(items, labels, sizes) | object  |
| data      |           Objet with data           | object |
| overflowX |                                     | string  |



