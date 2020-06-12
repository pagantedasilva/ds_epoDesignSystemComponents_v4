# &lt;Slider&gt;

**Review**

&lt;Slider&gt; is a React Component providing an accessible Slider with the EPO style, part of the EPO React Components.

**Demos**

![](./slider.png)

**Usage:**

```javascript

  const [value, setValue] = React.useState([60]);
  const [valueR, setValueR] = React.useState([20, 80]);
  const [valueC, setValueC] = React.useState([200]);
  
    <h2>Slider Basic Usage</h2>
    <hr/>
    <Slider value={value} min={0} max={100} step={1} onChange={({value}: any) => setValue(value)}/>
    <h2>Slider Range</h2>
    <hr/>
    <Slider value={valueR} min={100} max={500} step={10} onChange={({value}: any) => setValueR(value)}/>
    <h2>Slider Overrides Usage</h2>
    <hr/>
    <Slider value={valueC} min={100} max={500} step={10} sliderType='custom' onChange={({value}: any) => setValueC(value)}/>
```

**API:**

| Property   |                    Description                    |   Type   |
|------------|:-------------------------------------------------:|:--------:|
| value      |        Actual value (must have any value)         | number[] |
| min        |                   Minimum value                   |  number  |
| max        |                   Maximun value                   |  number  |
| step       | The granularity the slider can step through value |  number  |
| sliderType |               For the custom style                |  string  |
| onChange   |                Change slider value                |   any    |
