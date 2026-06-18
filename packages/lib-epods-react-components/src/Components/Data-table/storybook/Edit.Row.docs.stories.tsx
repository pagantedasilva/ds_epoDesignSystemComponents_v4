import React, { useState } from 'react';
import { DataTable } from '..';
import { Column } from '../../Column';
import { Input } from '../../Input';
import { Button } from '../../Button';
import { Select } from '../../Select';

export default {
  title: 'Information/DataTable/Edit',
  component: DataTable,
  parameters: {
    docs: {
      description: {
        component: '',
      },
    },
  },
};

type EditRow = {
  id: number;
  code: string;
  name: string;
  price: number;
  avaliable: boolean;
};

type Product = { id: number; code: string; name: string; price: number; avaliable: boolean };

export const EditRow = () => {
  const [products, setProducts] = useState([
    { id: 1, code: 'A001', name: 'Laptop', price: 1000, avaliable: true },
    { id: 2, code: 'A002', name: 'Phone', price: 500, avaliable: false },
    { id: 3, code: 'A003', name: 'Tablet', price: 750, avaliable: false },
  ]);
  const [draftItems, setDraftItems] = useState<Product[]>(products);
  const [rowSnapshot, setRowSnapshot] = useState<Product | null>(null);
  const [editingRowId, setEditingRowId] = useState<number | null>(null);

  const handleEditStart = (id: number) => {
    const targetRow = draftItems.find((i) => i.id === id);
    if (targetRow) {
      setRowSnapshot({ ...targetRow });
      setEditingRowId(id);
    }
  };

  const handleItemChange = (id: number, field: keyof Product, value: string | boolean | number) => {
    setDraftItems((prev) => prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const handleRowSave = (id: number) => {
    const findItem = () => draftItems.find((d) => d.id === id);
    setProducts((prev) => prev.map((item) => (item.id === id ? findItem() || item : item)));
    setEditingRowId(null);
    setRowSnapshot(null);
  };

  const handleEditCancel = (id: number) => {
    if (rowSnapshot) {
      setDraftItems((prev) => prev.map((item) => (item.id === id ? rowSnapshot : item)));
    }
    setEditingRowId(null);
    setRowSnapshot(null);
  };

  const avaliableOptions = [
    { label: 'Yes', id: 'yes' },
    { label: 'No', id: 'no' },
  ];

  const coerceValue = <K extends keyof EditRow>(field: K, raw: string): EditRow[K] => {
    if (field === 'price') return Number(raw) as EditRow[K];
    if (field === 'avaliable') return (raw === 'true') as EditRow[K];
    return raw as EditRow[K];
  };

  const renderEditor = (rowData: EditRow, field: keyof EditRow) => {
    if (editingRowId === rowData.id) {
      if (field === 'avaliable') {
        return (
          <Select
            options={avaliableOptions}
            value={[rowData.avaliable ? avaliableOptions[0] : avaliableOptions[1]]}
            onChange={(params) => {
              handleItemChange(rowData.id, field, params.value[0].id === 'yes');
            }}
            clearable={false}
          />
        );
      }

      return (
        <Input
          type="text"
          value={rowData[field]}
          onChange={(e) => {
            const val = coerceValue(field, e.target.value);
            handleItemChange(rowData.id, field, val);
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

  const actionBodyTemplate = (rowData: EditRow) => {
    const editing = editingRowId === rowData.id;
    return editing ? (
      <>
        <Button
          iconBefore="save"
          theme="tertiary"
          onClick={() => handleRowSave(rowData.id)}
          style={{ marginRight: 5 }}
        />
        <Button iconBefore="close" theme="tertiary" onClick={() => handleEditCancel(rowData.id)} />
      </>
    ) : (
      <Button iconBefore="mode_edit" theme="tertiary" onClick={() => handleEditStart(rowData.id)} />
    );
  };

  return (
    <div className="card">
      <DataTable value={draftItems} dataKey="id">
        <Column field="code" header="Code" body={(rowData) => renderEditor(rowData, 'code')} />
        <Column field="name" header="Name" body={(rowData) => renderEditor(rowData, 'name')} />
        <Column field="price" header="Price" body={(rowData) => renderEditor(rowData, 'price')} />
        <Column field="avaliable" header="Avaliable" body={(rowData) => renderEditor(rowData, 'avaliable')} />
        <Column header="Actions" body={actionBodyTemplate} style={{ width: '90px' }} />
      </DataTable>
    </div>
  );
};
