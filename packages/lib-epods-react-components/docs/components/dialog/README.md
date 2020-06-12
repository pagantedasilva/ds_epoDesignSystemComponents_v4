# &lt;Dialog&gt;


**Review**

&lt;Dialog&gt; is a React Component providing an accessible Dialog with the EPO style, part of the EPO React Components.

**Demos**

![](./dialog.png)

**Usage:**

```javascript
<Dialog 
    onClose={close} 
    isOpen={isOpen} 
    header="Hello all!" 
    cancelButton={(event) => {close()}} 
    primaryButton={(event) => {alert("PRIMARY"); close()}} 
>
    <p>
        In the above code sample, clicking the button invokes a handler 
        function that is passed into the child Color Form component via 
        props from the parent Color component. This function then triggers 
        the parent component to add the new color to the state, and triggers
         a re-render via the setState function.
    </p>
</Dialog>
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


