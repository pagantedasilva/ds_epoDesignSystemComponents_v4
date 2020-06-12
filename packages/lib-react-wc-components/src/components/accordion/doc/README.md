# &lt;epo-accordion&gt;


**Review**

&lt;epo-accordion&gt; is a Web Component providing an accessible Accordion with the EPO style, part of the EPO Web Components.

**Demos**

![](./accordion.png)

**Usage:**

```javascript

<Accordion>
    <div title="panel 1">content 001</div>
    <div title="panel 2">conentent 002</div>
</Accordion>

<Accordion multiple>
    <div title="panel 1">content 001</div>
    <div title="panel 2">content 002</div>
</Accordion>

<Panel title="panel simple">content simple panel</Panel>

<Panel expanded title="panel 1 y panel 2">panel 1</Panel>

<Button onClick={e => toggle(e)}>
    <Icon icon="warning" />
</Button>
<DecoupledPanel expanded={expanded} title="Panel 1 and 2">
    content panel
</DecoupledPanel>
```

**API:**

 - Accordion
| Property | Description                                           | Type            |
|----------|-------------------------------------------------------|-----------------|
| multiple | If multiple accordions is expanded = true, else false | booelan         |
| expanded | If accordion is expanded = true, else false           | boolean         |
| title    | Title of the accordion                                | string          |
| children | HTML content                                          | HTML components |

 - Panel
| Property | Description                                 |            Type |
|----------|---------------------------------------------|----------------:|
| title    | Title of the accordion                      |          string |
| expanded | If accordion is expanded = true, else false |         boolean |
| children | HTML content                                | HTML components |

 - DecoupledPanel
| Property | Description                                 |            Type |
|----------|---------------------------------------------|----------------:|
| title    | Title of the accordion                      |          string |
| expanded | If accordion is expanded = true, else false |         boolean |
| children | HTML content                                | HTML components |
| cover    | Overlay the panel                           |         boolean |

