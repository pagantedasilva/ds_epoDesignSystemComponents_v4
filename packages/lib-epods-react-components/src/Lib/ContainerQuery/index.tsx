import React, { useState, createRef, useEffect } from 'react'
import ReactResizeDetector, { useResizeDetector, withResizeDetector } from 'react-resize-detector';

const useRefDimensions = (ref: any, definition: {
  size: string;
  values: string[];
}[]) => {
  const [dimensions, setDimensions] = useState({ width: 1, height: 2 })
  const [vars, setVars] = useState({})
  React.useEffect(() => {
    if (ref.current) {
      const { current } = ref
      const boundingRect = current.getBoundingClientRect()
      const { width, height } = boundingRect

      let _arrayVars: string[] = [];
      let _style: any = {}
      //console.log(definition)
      definition.forEach((element: any) => {
        if (Math.round(width) > element.size) {
          console.log("Math.round(width) > element.size", Math.round(width) > element.size)
          element.values.forEach((value: any, index: number) => {
            _arrayVars.push(value)
            _style["--epods--cnt-" + (index + 1)] = value;
          });
        }
      });

      setVars(_style)

      setDimensions({ width: Math.round(width), height: Math.round(height) })

    }
  }, [ref])
  return { dimensions, vars }
}

export const Container = (props: any) => {
  const [count, setCount] = useState(0);
  const [vars, setVars] = useState({})
  const { width, height, ref } = useResizeDetector<HTMLDivElement>();
  // { refreshMode: 'debounce', refreshRate: 2000, skipOnMount: true }


  const definition = [
    {
      size: '0',
      values: ['25%', '25%', '25%', '25%']
    },
    {
      size: '400',
      values: ['15%', '25%', '15%', '25%']
    },
    {
      size: '900',
      values: ['15%', '15%', '15%', '15%']
    },
  ]

  useEffect(() => {
    if (width) {
      setCount(count => count + 1);

      console.log(definition)
      let _style: any = {}
      definition.forEach((element: any) => {
        console.log(element)
        if (width > element.size) {
          console.log("width > element.size", width > element.size)
          element.values.forEach((value: any, index: number) => {
            _style["--epods--cnt-" + (index + 1)] = value;
          });
        }
      });

      setVars(_style)
      console.log(JSON.stringify(vars))
    }
  }, [width]);

  return <div ref={ref}
    className={props.className}
    style={vars}>
    <div>{`Main div resized ${count} times`}</div>
    <div>{`Width: ${width}, Height: ${height}`}</div>
    {JSON.stringify(vars)}
    <hr />
    {props.children}
  </div>;
};
