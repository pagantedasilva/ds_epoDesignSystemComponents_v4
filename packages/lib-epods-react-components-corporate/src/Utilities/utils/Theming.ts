const boxShorthand =
  <Key extends string>([topKey, rightKey, bottomKey, leftKey]: [Key, Key, Key, Key]) =>
  (...values: string[]): Record<Key, string> | undefined => {
    if (!values.length || values.length > 4) return;

    const [top, right = top, bottom = top, left = right] = values;

    return {
      [topKey]: top,
      [rightKey]: right,
      [bottomKey]: bottom,
      [leftKey]: left,
    } as Record<Key, string>;
  };

export const paddingSize = boxShorthand(['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft']);

export const marginSize = boxShorthand(['marginTop', 'marginRight', 'marginBottom', 'marginLeft']);

export const borderWidth = boxShorthand(['borderTopWidth', 'borderRightWidth', 'borderBottomWidth', 'borderLeftWidth']);

export const borderColor = boxShorthand(['borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor']);

export const borderStyle = boxShorthand(['borderTopStyle', 'borderRightStyle', 'borderBottomStyle', 'borderLeftStyle']);
