import React from 'react';
import { MIcon } from '@epo/epods-react-components/lib/Components/Icon';

interface VisibilityIconProps {
  visible: boolean;
  disabled?: boolean;
}

export const VisibilityIcon: React.FC<VisibilityIconProps> = ({ visible, disabled = false }) => {
  const [hovered, setHovered] = React.useState(false);

  let color: string;

  if (disabled) {
    color = 'var(--epods--color-text-button-tertiary-disabled)';
  } else if (hovered) {
    color = 'var(--epods--color-text-disabled)';
  } else {
    color = 'var(--epods--color-text-secondary)';
  }

  return (
    <span onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <MIcon icon={`visibility${visible ? '' : '_off'}`} size="var(--epods--icon-small)" color={color} />
    </span>
  );
};
