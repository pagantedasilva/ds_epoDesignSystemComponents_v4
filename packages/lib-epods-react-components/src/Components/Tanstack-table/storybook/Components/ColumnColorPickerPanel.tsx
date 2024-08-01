import React, { useState } from 'react';
import { Popover } from '../../../Popover';
import { Button } from '../../../Button';
import { Input } from '../../../Input';

interface ColorPickerPanelProps {
  columns: any[];
  onChangeColor: (columnId: string, color: string) => void;
}

const ColumnColorPickerPanel: React.FC<ColorPickerPanelProps> = ({ columns, onChangeColor }) => {
  const [isOpenPopover, setIsOpenPopover] = useState<boolean>(false);
  const [selectedColors, setSelectedColors] = useState<{ [key: string]: string }>({});

  const handleColorChange = (columnId: string, color: string) => {
    setSelectedColors((prevColors) => ({
      ...prevColors,
      [columnId]: color,
    }));
    onChangeColor(columnId, color);
  };

  return (
    <Popover
      isOpen={isOpenPopover}
      inverted
      size="large"
      placement="right"
      content={
        <div style={{ zIndex: '1' }}>
          <div className="mb-xs" style={{ textAlign: 'center' }}>
            Column Background Color Preferences
          </div>
          <div
            className="border border-light rounded py-m position-relative p-xs"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '10px',
              height: '300px',
              overflow: 'auto',
            }}
          >
            {columns.map((column) => (
              <div
                key={column.id}
                style={{ margin: '10px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}
              >
                <label>{column.columnDef.header}</label>
                <Input
                  type="color"
                  size="compact"
                  value={selectedColors[column.id] || '#ffffff'}
                  onChange={(e) => handleColorChange(column.id, e.target.value)}
                  translate={undefined}
                />
              </div>
            ))}
          </div>
        </div>
      }
      onClickOutside={() => setIsOpenPopover(false)}
      onClick={() => setIsOpenPopover(true)}
      onEsc={() => setIsOpenPopover(false)}
    >
      <Button
        theme="tertiary"
        className="m-xxs"
        iconBefore="colorize"
        aria-label="colorize columns"
        data-qa="colorize_columns"
        text="Column color picker"
      />
    </Popover>
  );
};

export default ColumnColorPickerPanel;
