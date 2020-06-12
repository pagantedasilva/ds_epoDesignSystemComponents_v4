# &lt;epo-slider&gt;

**Review**

&lt;epo-slider&gt; is a Web Component providing an accessible Slider with the EPO style, part of the EPO Web Components.

**Demos**

![](./slider.png)

**Usage:**

```javascript

<h2>Slider</h2>
<hr />
<epo-slider id="sl"></epo-slider>
<h2>Slider Range</h2>
<hr />
<epo-slider id="sl2"></epo-slider>
<h2>Slider Overrides Usage</h2>
<epo-slider id="sl3" min="0" max="500" step="10" slider-type="custom"></epo-slider>

document.getElementById("sl").value = [60];
document.getElementById("sl").onChange = prop =>
    (document.getElementById("sl").value = prop.value);

document.getElementById("sl2").value = [20, 60];
document.getElementById("sl2").onChange = prop => {
    document.getElementById("sl2").value = prop.value;
};

document.getElementById("sl3").value = [200];
document.getElementById("sl3").onChange = prop =>
    (document.getElementById("sl3").value = prop.value);

```

**API:**

| Attribures |                    Description                    |   Type   |
|------------|:-------------------------------------------------:|:--------:|
| value      |        Actual value (must have any value)         | number[] |
| sliderType |               For the custom style                |  string  |
| onChange   |                Change slider value                |   any    |
| min        |                   Minimum value                   |  number  |
| max        |                   Maximun value                   |  number  |
| step       | The granularity the slider can step through value |  number  |

| Properties  |     Description      |  Type  |
|-------------|:--------------------:|:------:|
| slider-type | For the custom style | string |
