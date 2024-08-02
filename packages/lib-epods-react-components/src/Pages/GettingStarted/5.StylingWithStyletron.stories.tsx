import React from 'react';

const Story = () => (
  <div className="p-m w-lg-16-24 mx-auto">
    <h1>Tools</h1>
    <hr />
    <div className="px-l">
      <p>The components of the EPO design system ...</p>
      <p> </p>
      <h3 className="mt-l" id="the-root-input-props">
        The root-props and input-props properties
      </h3>
      <hr />
      <p>
        All components have a prperty called "root-props", it allows to inject any attribute to the root element of the
        component.
      </p>
      <pre>
        <code>{`export const FooComponent = (props: FooComponentProps) => {
  return (
    <Component root-props={{custom-attr: "custom value"}} {...props} />              
  )
}`}</code>
      </pre>
      <p> </p>
      <p>For the form components that contains an internal input item, there is also a input-props property.</p>
      <pre>
        <code>{`export const FooComponent = (props: FooComponentProps) => {
  return (
    <ComponentWithInput input-props={{custom-attr: "custom value"}} {...props} />              
  )
}`}</code>
      </pre>
      <p> </p>
      <h3 className="mt-l" id="adding-refs">
        Adding ref property to a component
      </h3>
      <hr />
      <p>
        You can not use directly the ref property, but you can use the root-props to inject a ref into the component.
      </p>
      <p>Some form component have their own ref property for the input element (e.g., inputRef)</p>
      <pre>
        <code>{`export const FooComponent = (props: FooComponentProps) => {
  return (
    <Component root-props={{ref: myRef}} {...props} />              
  )
}`}</code>
      </pre>
      <p> </p>
      <h3 className="mt-l" id="fordwareref-with-overlays">
        ForwardRef with Tooltips and Popovers
      </h3>
      <hr />
      <p>Depending on how you are using the component an error may appear in your devTools console.</p>
      <pre>
        <code>{`const ButtonRef = React.forwardRef((props: any, ref) => {
  return <Button {...props} root-props={{ ref }} />;
});
          
export const FooComponent = (props: FooComponentProps) => {
  return (
    <Tooltip content="Tooltip info text">
      <ButtonRef>Button label</Button>
    <Tooltip/>              
  )
}`}</code>
      </pre>
      <p> </p>
      <h3 className="mt-l" id="use-the-classname-to-add-inline-styles">
        Use the className to add inline styles
      </h3>
      <hr />
      <p>
        The className property is available in the DS components. This new auto-generated classNames will be attached in
        the root element of the component.
      </p>
      <pre>
        <code>{`import { useStyletron } from "@epo/epods-react-components/lib/Themes";
          
export const FooComponent = (props: FooComponentProps) => {
  const [css, theme] = useStyletron();
  return (
    <Component className={css({ maxWidth: "400px" })} {...props} />              
  )
}`}</code>
      </pre>
    </div>
  </div>
);

export default {
  title: 'ComponentsLibrary/GettingStarted',
};

export const StylingWithStyletron = Story.bind({});
