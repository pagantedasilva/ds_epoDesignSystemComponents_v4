import React, { useState } from 'react';
import { StandardClausesNext } from '..';
import { Button } from '../../../Button';
import { dataSC } from '../../MockData';
export default {
  title: 'Forms/Editor/Plugins',
  component: StandardClausesNext,
};

export const StandardClausesNextPlugin = () => {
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
      <StandardClausesNext
        openModal={isOpen}
        standardCauses={dataSC}
        handleClose={handleClose}
        handleSave={handleSave}
      />
    </div>
  );
};
