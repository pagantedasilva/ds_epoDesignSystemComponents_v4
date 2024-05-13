import { CSSProperties } from "react";
import { StyleObject } from "styletron-standard";

export function parseStyleObject(styleObject: StyleObject): CSSProperties {
  const cssProperties: CSSProperties = {};

  Object.keys(styleObject).forEach(key => {
    cssProperties[key] = styleObject[key];
  });

  return cssProperties;
}