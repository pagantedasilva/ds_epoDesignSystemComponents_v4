import React from 'react';
import { Button } from '../../../Button';
import { Input } from '../../../Input';

export function FormComponent(props: { id: string }) {
  const [value, setValue] = React.useState('Default');
  return (
    <div className="p-m">
      <Input
        tabIndex={0}
        name="name"
        id="id-input"
        placeholder="Placeholder"
        clearable
        value={value}
        aria-label="Real label"
        onChange={(e: any) => setValue(e.target.value)}
        iconBefore="search"
        className="w-8-24"
      />
      <p>
        <b>Value: </b> {value}
      </p>
      <Button onClick={() => setValue('Value changed!')}>Change value from external event</Button>
    </div>
  );
}
