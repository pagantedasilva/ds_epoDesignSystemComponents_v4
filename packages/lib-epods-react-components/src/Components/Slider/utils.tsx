export const handleKeyDown = (e, value, thumbIndex, onChange, min, max, defaultKeyDown, disabled) => {
  if (e.code !== 'Home' && e.code !== 'End') {
    defaultKeyDown(e);
  }
  if ((e.code === 'Home' || e.code === 'End') && !disabled) {
    e.preventDefault();
    const newValue = [...value];
    let targetValue;

    const prev = newValue[thumbIndex - 1];
    const next = newValue[thumbIndex + 1];

    if (e.code === 'Home') {
      targetValue = typeof prev !== 'undefined' && prev > min ? prev : min;
    }
    if (e.code === 'End') {
      targetValue = typeof next !== 'undefined' && next < max ? next : max;
    }
    newValue[thumbIndex] = targetValue;
    onChange?.({ value: newValue });
  }
};
