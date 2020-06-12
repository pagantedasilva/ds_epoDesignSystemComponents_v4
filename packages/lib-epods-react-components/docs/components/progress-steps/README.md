# &lt;ProgressSteps&gt;


**Review**

&lt;ProgressSteps&gt; is a React Component providing an accessible Stepper with the EPO style, part of the EPO React Components.

**Demos**

![](./stepper.png)

**Usage:**

```javascript
  const [currentA, setCurrentA] = React.useState(0);
  const [currentB, setCurrentB] = React.useState(0);

<ProgressSteps current={currentA}>
    <NumberedStep title="Verify Address">
        <p>Address on file: 1455 Market Street</p>
        <Button theme="large secondary" onClick={() => setCurrentA(1)}>
        Next
        </Button>
    </NumberedStep>
    <NumberedStep title="Verify Payment">
        <p>Payment verified</p>
        <Button theme="large secondary" onClick={() => setCurrentA(1)}>
        Previous
        </Button>
        <Button theme="large secondary" onClick={() => setCurrentA(2)}>
        Next
        </Button>
    </NumberedStep>
    <NumberedStep title="Finish Payment">
        <p>Payment verified</p>
        <Button theme="large secondary" onClick={() => setCurrentA(1)}>
        Previous
        </Button>
        <Button theme="normal tertiary" onClick={() => setCurrentA(0)}>
        Finish
        </Button>
    </NumberedStep>
</ProgressSteps>

<ProgressSteps current={currentB}>
    <Step title="Verify Address">
        <p>Address on file: 1455 Market Street</p>
        <Button theme="large secondary" onClick={() => setCurrentB(1)}>
        Next
        </Button>
    </Step>
    <Step title="Verify Payment">
        <p>Payment verified</p>
        <Button theme="large secondary" onClick={() => setCurrentB(1)}>
        Previous
        </Button>
        <Button theme="large secondary" onClick={() => setCurrentB(2)}>
        Next
        </Button>
    </Step>
    <Step title="Finish Payment">
        <p>Payment verified</p>
        <Button theme="large secondary" onClick={() => setCurrentB(1)}>
        Previous
        </Button>
        <Button theme="normal tertiary" onClick={() => setCurrentB(0)}>
        Finish
        </Button>
    </Step>
</ProgressSteps>

```

**API:**


| Child    |              Description              |          Type |
|----------|:-------------------------------------:|--------------:|
| current  | Defines the current active step index |        number |
| children |         Step/EpoNumberStep         | React Element |


- Step / EpoNumberStep:

| Property |     Description     |                Type |
|----------|:-------------------:|--------------------:|
| title    |  Title of the step  |              string |
| content  | Content of the step | React/HTML elements |

