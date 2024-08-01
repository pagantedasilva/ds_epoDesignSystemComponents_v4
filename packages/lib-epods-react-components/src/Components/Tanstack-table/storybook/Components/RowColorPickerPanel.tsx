import React, { useEffect, useState } from 'react';
import { Popover } from '../../../Popover';
import { Button } from '../../../Button';
import { Input } from '../../../Input';

interface RowColorPickerPanelProps {
  taskKeys: string[];
  rowColors: { [key: string]: string };
  onChangeColor: (taskKey: string, color: string) => void;
}

const RowColorPickerPanel: React.FC<RowColorPickerPanelProps> = ({ taskKeys, rowColors, onChangeColor }) => {
  const [isOpenPopover, setIsOpenPopover] = useState<boolean>(false);
  const [selectedColors, setSelectedColors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    setSelectedColors(rowColors);
  }, [rowColors]);

  const handleColorChange = (taskType: string, color: string) => {
    setSelectedColors((prevColors) => ({
      ...prevColors,
      [taskType]: color,
    }));
    onChangeColor(taskType, color);
  };

  return (
    <Popover
      isOpen={isOpenPopover}
      inverted
      size="large"
      placement="right"
      content={
        <div>
          <div className="mb-xs" style={{ textAlign: 'center' }}>
            Row Background Color Preferences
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
            {taskKeys.map((taskKey) => (
              <div
                key={taskKey}
                style={{ margin: '10px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}
              >
                <label>{taskKey}</label>
                <Input
                  type="color"
                  size="compact"
                  value={selectedColors[taskKey] || '#ffffff'}
                  onChange={(e) => handleColorChange(taskKey, e.target.value)}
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
        aria-label="colorize rows"
        data-qa="colorize_rows"
        text="Row color picker"
      />
    </Popover>
  );
};

export default RowColorPickerPanel;
