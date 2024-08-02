import React, { useState } from 'react';
import { Button, Dialog, Input } from '../../index';

const SearchInput = () => {
  const [input, setInput] = useState();
  const [isOpenDialog, setIsOpenDialog] = useState(false);

  return (
    <>
      <div className="epo-flex">
        <Input
          value={input}
          onChange={(e: any) => setInput(e.target.value)}
          placeholder="Search place holder"
          className="mr-xs"
          clearable
        />
        <Button iconBefore="search" onClick={() => setIsOpenDialog(true)} aria-label="Search Button" />
      </div>
      <Dialog onClose={() => setIsOpenDialog(false)} isOpen={isOpenDialog} header="Searching...">
        <div className="epo-grid epo-flex-flow-column">
          <div className="epo-flex epo-col">Serch data </div>
          <div className="epo-flex epo-col">{input}</div>
        </div>
      </Dialog>
    </>
  );
};

export default SearchInput;
