import React, { useState, createRef, useEffect } from 'react'
import ReactResizeDetector, { useResizeDetector, withResizeDetector } from 'react-resize-detector';

export const Container = (props: any) => {
  const [count, setCount] = useState(0);
  const [vars, setVars] = useState({})
  const { width, height, ref } = useResizeDetector<HTMLDivElement>();
  // { refreshMode: 'debounce', refreshRate: 2000, skipOnMount: true }

  //*
  //Example 1
  const definition = [
    {
      size: '0',
      values: ['20%', '20%', '20%', '0', '0']
    },
    {
      size: '600',
      values: ['15%', '25%', '15%', '25%', 'none']
    },
    {
      size: '900',
      values: ['15%', '15%', '15%', '15%', 'none']
    },
  ]
  /*/
  //Example 2
  const definition = [
    {
      size: '0',
      values: ['20%', '20%', '20%', '20%']
    },
    {
      size: '600',
      values: ['15%', '25%', '15%', '25%']
    },
    {
      size: '900',
      values: ['15%', '15%', '15%', '15%']
    },
  ]
  //*/


  useEffect(() => {
    if (width) {
      setCount(count => count + 1);
      let _style: any = {}
      let _vars: any = []
      definition.forEach((element: any) => {
        if (width > element.size) {
          _vars = element.values
          element.values.forEach((value: any, index: number) => {
            _style["--epods--cnt-" + (index + 1)] = value;
          });
        }
      });
      setVars(_style)
      props.onChange && props.onChange(_vars)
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
