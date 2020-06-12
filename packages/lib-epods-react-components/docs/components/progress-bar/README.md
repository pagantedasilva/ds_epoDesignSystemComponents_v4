# &lt;ProgressBar&gt;

**Review**

&lt;ProgressBar&gt; is a React Component providing an accessible ProgressBar with the EPO style, part of the EPO React Components.

**Demos**

![](./progressBar.png)

**Usage:**

```javascript
    ...
    const SUCCESS_VALUE = 100;

    function useInterval(callback: () => void, delay: number | null) {
        const savedCallback = React.useRef(() => { });
        React.useEffect(() => {
            savedCallback.current = callback;
        }, [callback]);
        React.useEffect((): any => {
            function tick() {
                savedCallback.current();
            }
            if (delay !== null) {
                let id = setInterval(tick, delay);
                return () => clearInterval(id);
            }
        }, [delay]);
    }

    const [value, setValue] = React.useState(10);
    useInterval(() => {
        if (value < SUCCESS_VALUE) {
            setValue(value + 10);
        } else {
            setValue(0);
        }
    }, 1000);

    return (
        <div>
            <h3>Simple</h3>
            <ProgressBar value={value} />

            <h3>Labeled</h3>
            <ProgressBar value={value} showLabel />

            <h3>Custom Labeled</h3>
            <ProgressBar value={value} max={SUCCESS_VALUE} showLabel
                getProgressLabel={(currentValue: any, successValue: any) =>
                    `${currentValue}mb out of ${successValue}mb downloaded`
                }
            />

            <h3>Custom</h3>
            <ProgressBar value={value} barType = 'custom' />
        </div>
    )
}
```

**API:**

| Property         |                 Description                  |  Type   |
|------------------|:--------------------------------------------:|:-------:|
| value            |         Progess bar value attribute          | number  |
| max              |  Can be used to set a custom success value   | number  |
| showLabel        |  Can be used to show the progress bar label  | boolean |
| getProgressLabel |  Can be used to show the progress bar label  |   obj   |
| barType          | For the custom style (valid value: "custom") | String  |

