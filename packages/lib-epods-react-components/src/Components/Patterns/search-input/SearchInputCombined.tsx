import React, { useState } from 'react';
import { Button, Dialog, Input, Dropdown } from '../../index';

const SearchInputCombined = () => {
  const [input, setInput] = useState();
  const [search, setSearch] = useState<any>([]);
  const [isOpenDialog, setIsOpenDialog] = useState(false);

  return (
    <>
      <div className="epo-flex">
        <div style={{ minWidth: '200px', flexGrow: 1 }} className="mr-xs">
          <Input
            value={input}
            onChange={(e: any) => setInput(e.target.value)}
            placeholder="Search place holder"
            clearable
          />
        </div>
        <div style={{ minWidth: '200px', flexGrow: 1 }} className="mr-xs">
          <Dropdown
            preset={'select'}
            options={[
              { label: 'Section 1', id: 's1' },
              { label: 'Section 2', id: 's2' },
              { label: 'Section 3', id: 's3' },
            ]}
            onChange={({ value }: any) => setSearch(value[0])}
          />
        </div>
        <div>
          <Button iconBefore="search" onClick={() => setIsOpenDialog(true)} aria-label="Search Button" />
        </div>
      </div>
      <Dialog
        onClose={() => {
          setIsOpenDialog(false);
        }}
        isOpen={isOpenDialog}
        header="Searching..."
      >
        <div className="epo-grid epo-flex-flow-column">
          <div className="epo-row">
            <div className="epo-flex epo-col">Serch data </div>
            <div className="epo-flex epo-col">{input}</div>
          </div>
          <div className="epo-row">
            <div className="epo-flex epo-col">Section</div>
            <div className="epo-flex epo-col">{search.label}</div>
          </div>
        </div>
      </Dialog>
    </>
  );
};
export default SearchInputCombined;
