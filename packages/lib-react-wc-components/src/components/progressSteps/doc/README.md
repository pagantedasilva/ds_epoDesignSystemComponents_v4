# &lt;epo-progress-steps&gt;

**Review**

&lt;epo-progress-steps&gt; is a Web Component providing an accessible Progress Steps with the EPO style, part of the EPO Web Components.

**Demos**

![](./steps.png)

**Usage:**

```javascript
  <epo-progress-steps id="prTest">
    <epo-step title="Verify Address 2">
      <p>Address on file: 1455 Market Street</p>
    </epo-step>
    <epo-step title="Verify Paymen 2t">
      <p>Payment verified</p>
    </epo-step>
    <epo-step title="Confirmed">
      <p>Payment verified</p>
    </epo-step>
    <epo-step title="Finish">
      <p>Finish verified</p>
    </epo-step>
  </epo-progress-steps>

  <epo-progress-steps id="prTest2">
    <epo-step title="Verify Address 2">
      <p>Address on file: 1455 Market Street</p>
    </epo-step>
    <epo-step title="Verify Paymen 2t">
      <p>Payment verified</p>
    </epo-step>
    <epo-step title="Confirmed">
      <p>Payment verified</p>
    </epo-step>
  </epo-progress-steps>
  
  <epo-progress-steps id="prTest3"></epo-progress-steps>

  <script>
      document.getElementById("prTest").current = 0;
      document.getElementById("prTest").numbered = true;
      document.getElementById("prTest").previousButton = true;
      document.getElementById("prTest").nextButton = true;
      document.getElementById("prTest").onFinishButton = () => alert();

      document.getElementById("prTest2").current = 0;
      document.getElementById("prTest2").previousButton = true;
      document.getElementById("prTest2").nextButton = true;
      document.getElementById("prTest2").onFinishButton = () => alert();

      document.getElementById("prTest3").current = 0;
      document.getElementById("prTest3").numbered = true;
      document.getElementById("prTest3").items = [
        {
          title: "Verify Address",
          subItems: [
            { component: "text", text: "Address on file: 1455 Market Street" },
            { component: "nextButton", nextStep: 1 }
          ]
        },
        {
          title: "Verify Payment",
          subItems: [
            { component: "text", text: "Payment verified: 50€" },
            { component: "previousButton", previousStep: 0 },
            { component: "nextButton", nextStep: 2 }
          ]
        },
        {
          title: "Verify Card",
          subItems: [
            { component: "text", text: "Card verified" },
            { component: "previousButton", previousStep: 1 },
            { component: "nextButton", nextStep: 3 }
          ]
        },
        {
          title: "Finish",
          subItems: [
            { component: "text", text: "Payment verified" },
            { component: "previousButton", previousStep: 2 },
            {
              component: "finishButton",
              previousStep: 0,
              onFinishButton: () => alert("finish")
            }
          ]
        }
      ];
  </script>
```

**API:**

 - Option 1 (with children)

| Attributes     |                Description                 |     Type     |
|----------------|:------------------------------------------:|:------------:|
| epo-step       |            Content of the step             | HTML element |
| nextButton     |   Automatically insert next step button    |   Boolean    |
| onFinishButton | Function dispatched on click finish button |  function  |

| Property        |                Description                |  Type   |
|-----------------|:-----------------------------------------:|:-------:|
| numbered        | Style of the stepper: numbered or pointed | Boolean |
| previous-button | Automatically insert previous step button | Boolean |
| next-button     |   Automatically insert next step button   | Boolean |
| current         |               Initial step                | number  |

- epo-step

| Property |     Description     |     Type      |
|----------|:-------------------:|:-------------:|
| title    |  Title of the Step  |    string     |
| content  | Content of the step | HTML elements |

 - Option 2 (with array)

| Property |   Description    |  Type   |
|----------|:----------------:|:-------:|
| items    | Array of objects | array[] |


 - item object

| key      |       Description       | value  |
|----------|:-----------------------:|:------:|
| title    |    Title of the Step    | string |
| subItems | Array of sub-components | Object |

 - subitem object

| key            |                           Description                           |   value    |
|----------------|:---------------------------------------------------------------:|:----------:|
| component      | type of component (text/nextButton/previousButton/finishButton) |   String   |
| text           |                     Value of the component                      |   String   |
| nextStep       |         Next tep to go after click (button click event)         |   String   |
| previousStep   |      Previous step to go after click (button click event)       |   String   |
| onFinishButton |           Function dispatched on click finish button            | function() |

Each step is represed by an object, eg:
```javascript
items = [
      {
        title: "Verify Address",
        subItems: [
          { component: "text", text: "Address on file: 1455 Market Street" },
          { component: "nextButton", nextStep: 1 }
        ]
      },
      {
        title: "Finish",
        subItems: [
          { component: "text", text: "Payment verified" },
          { component: "previousButton", previousStep: 2 },
          {
            component: "finishButton",
            previousStep: 0,
            onFinishButton: () => alert("finish")
          }
        ]

```