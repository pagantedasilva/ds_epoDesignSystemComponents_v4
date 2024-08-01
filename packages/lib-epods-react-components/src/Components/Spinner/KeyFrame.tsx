import React from 'react';

interface IProps {
  name: string;
  [key: string]: any;
}

export const Keyframes = (props: IProps) => {
  const toCss = (cssObject: React.CSSProperties | string) =>
    typeof cssObject === 'string'
      ? cssObject
      : Object.keys(cssObject).reduce((accumulator, key) => {
          const cssKey = key.replace(/[A-Z]/g, (v) => `-${v.toLowerCase()}`);
          const cssValue = cssObject[key].toString().replace(/'/g, '');
          return `${accumulator}${cssKey}:${cssValue};`;
        }, '');

  const generateKeyframeStyle = (key): string => {
    if (['from', 'to'].includes(key)) {
      return `${key} { ${toCss(props[key])} }`;
    }

    if (/^\d+$/.test(key)) {
      return `${key.replace('_', '')}% { ${toCss(props[key])} }`;
    }

    return '';
  };

  return (
    <style>
      {`@keyframes ${props.name} {
        ${Object.keys(props).map(generateKeyframeStyle).join(' ')}
      }`}
    </style>
  );
};
