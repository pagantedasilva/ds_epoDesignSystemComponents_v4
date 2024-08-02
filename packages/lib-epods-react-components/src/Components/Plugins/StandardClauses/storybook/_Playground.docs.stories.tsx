import React, { useState } from 'react';
import { StandardClauses } from '..';
import { Button } from '../../../Button';
import { dataSC } from '../../MockData';
export default {
  title: 'Forms/Editor/Plugins',
  component: StandardClauses,
};

export const StandardClausesPlugin = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
  };
  const handleSave = (e) => {
    console.log('Save event triggered: ', e);
  };

  return (
    <div>
      <Button onClick={() => setIsOpen(true)}>Open standard clauses</Button>
      <StandardClauses openModal={isOpen} standardCauses={dataSC} handleClose={handleClose} handleSave={handleSave} />
    </div>
  );
};
