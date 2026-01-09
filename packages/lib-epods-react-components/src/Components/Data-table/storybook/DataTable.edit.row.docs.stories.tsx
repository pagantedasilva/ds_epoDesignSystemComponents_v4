import React, { useState } from 'react';
import { DataTable } from '..';
import { Column } from '../../Column';
import { Dropdown } from '../../Dropdown';
import { Input } from '../../Input';
import { Button } from '../../Button';

export default {
  title: 'Information/DataTable/Edit',
  id: 'information-datatable-edit',
  component: DataTable,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

export const EditRow = () => {
  const [products, setProducts] = useState([
    { id: 1, code: 'A001', name: 'Laptop', price: 1000, avaliable: true },
    { id: 2, code: 'A002', name: 'Phone', price: 500, avaliable: false },
    { id: 3, code: 'A003', name: 'Tablet', price: 750, avaliable: false },
  ]);

  const [editingRowId, setEditingRowId] = useState<number | null>(null);

  const avaliableOptions = [
    { label: 'Yes', id: 'yes' },
    { label: 'No', id: 'no' },
  ];

  const renderEditor = (rowData, field) => {
    if (editingRowId === rowData.id) {
      if (field === 'avaliable') {
        return (
          <Dropdown
            options={avaliableOptions}
            value={[rowData.avaliable ? avaliableOptions[0] : avaliableOptions[1]]}
            onChange={(params) => {
              const _products = [...products];
              const index = _products.findIndex((p) => p.id === rowData.id);
              _products[index].avaliable = params.value[0].id === 'yes';
              setProducts(_products);
            }}
          />
        );
      }

      return (
        <Input
          type="text"
          value={rowData[field]}
          onChange={(e) => {
            const _products = [...products];
            const index = _products.findIndex((p) => p.id === rowData.id);
            _products[index][field] = e.target.value;
            setProducts(_products);
          }}
        />
      );
    }

    if (field === 'avaliable') {
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span
            style={{
              display: 'inline-block',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: rowData.avaliable ? 'green' : 'red',
            }}
          />
          {rowData.avaliable ? 'Yes' : 'No'}
        </div>
      );
    }

    return rowData[field];
  };

  const actionBodyTemplate = (rowData) => {
    const editing = editingRowId === rowData.id;
    return editing ? (
      <>
        <Button iconBefore="save" theme="tertiary" onClick={() => setEditingRowId(null)} style={{ marginRight: 5 }} />
        <Button iconBefore="close" theme="tertiary" onClick={() => setEditingRowId(null)} />
      </>
    ) : (
      <Button iconBefore="more_horiz" theme="tertiary" onClick={() => setEditingRowId(rowData.id)} />
    );
  };

  return (
    <div className="card">
      <DataTable value={products} dataKey="id">
        <Column field="code" header="Code" body={(rowData) => renderEditor(rowData, 'code')} />
        <Column field="name" header="Name" body={(rowData) => renderEditor(rowData, 'name')} />
        <Column field="price" header="Price" body={(rowData) => renderEditor(rowData, 'price')} />
        <Column field="avaliable" header="Avaliable" body={(rowData) => renderEditor(rowData, 'avaliable')} />
        <Column header="Actions" body={actionBodyTemplate} />
      </DataTable>
    </div>
  );
};
