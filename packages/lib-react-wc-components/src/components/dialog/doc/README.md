# &lt;epo-dialog&gt;


**Review**

&lt;epo-dialog&gt; is a Web Component providing an accessible Dialog with the EPO style, part of the EPO Web Components.

**Demos**

![](./dialog.png)

**Usage:**

```javascript
    <epo-button id="btn-dialog" id="btn-dialog">Open Dialog</epo-button>
    <epo-dialog id="dl" header="Header of Dialog">
        <p>
            In the above code sample, clicking the button invokes a handler
            function that is passed into the child Color Form component via props
            from the parent Color component. This function then triggers the
            parent component to add the new color to the state, and triggers a
            re-render via the setState function.
        </p>
    </epo-dialog>

<script>
    document.getElementById("btn-dialog").onClick = () => {
        document.getElementById("dl").isOpen = true;
    };
    document.getElementById("dl").onClose = () => {
        console.log("closeEvent");
        document.getElementById("dl").isOpen = false;
    };

    document.getElementById("dl").cancelButton = event => {
        console.log("cancelEvent");
        document.getElementById("dl").isOpen = false;
    };
    document.getElementById("dl").primaryButton = event => {
        console.log("acceptEvent");
        document.getElementById("dl").isOpen = false;
    };
</script>
```

**API:**


| Property      |                           Description                            |          Type |
|---------------|:----------------------------------------------------------------:|--------------:|
| header        |                       Title of the dialog                        |        string |
| children      |                      Content of the dialog                       | HTML elements |
| isOpen        | Boolean to indicate if the dialog is open or close (true, false) |       boolean |
| onClose       |         Event triggered when click in close icon dialog          |      function |
| cancelButton  |            Event triggered when click in cancelButton            |      function |
| primaryButton |           Event triggered when click in primaryButton            |      function |


