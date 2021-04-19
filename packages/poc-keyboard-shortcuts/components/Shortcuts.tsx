import {
  HotKeys,
  Hotkeys, 
  HotKeysProps
} from 'react-hotkeys';


export const Shortcuts: React.FC<HotKeysProps> = ({
  className = '',
  ...rest
}) => (
  <HotKeys className={`shortcuts ${className}`}{...rest} />
)