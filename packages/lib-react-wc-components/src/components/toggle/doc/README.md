# &lt;epo-toggle&gt;

**Review**

&lt;epo-toggle&gt; is a Web Component providing an accessible Toggle with the EPO style, part of the EPO Web Components.

**Demos**
![](./toggle.png)


**Usage:**

```javascript
      <epo-toggle id="tgl" literal-type="yesno">Toggle me</epo-toggle>
      <epo-toggle id="tgl2" literal-type="onoff">Toggle me</epo-toggle>

      <epo-toggle id="tgl3" literal-type="yesno" disabled checked>Toggle disabled</epo-toggle>
      <epo-toggle id="tgl4" literal-type="yesno" disabled>Toggle disabled</epo-toggle>
      
      document.getElementById("tgl").onChange = () => {
        document.getElementById("tgl").checked = !document.getElementById("tgl")
          .checked;
      };
      document.getElementById("tgl2").onChange = () => {
        document.getElementById("tgl2").checked = !document.getElementById(
          "tgl2"
        ).checked;
      };

```

**API:**

| Attribute   |     Description     |  Type  |
|-------------|:-------------------:|:------:|
| literalType | Yes - No / On - Off | string |
| onChange    | Change toggle state |  any   |

| Property     |     Description      |  Type   |
|--------------|:--------------------:|:-------:|
| literal-type | Yes - No / On - Off  | string  |
| disabled     |   Toggle disabled    | boolean |
| checked      | Is check the toggle? | boolean |

| Children | Description |
|----------|:-----------:|
| text     | Toggle Text |