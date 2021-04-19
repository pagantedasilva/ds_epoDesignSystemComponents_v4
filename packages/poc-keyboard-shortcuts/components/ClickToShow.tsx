import React from "react";
import { useKeyboardShortcut } from "../utils/shortcuts-manager/hooks/useKeyboardShortcut";
import { useHotkeys } from 'react-hotkeys-hook';

let LAST_ID = 0;
const generateId = () => `${LAST_ID++}`;

export const ClickToShow: React.FC<{ trigger: React.ReactElement }> = ({ trigger, children }) => {
  const [isShowing, setIsShowing] = React.useState<boolean>(false);

  const toggle = () => {
    setIsShowing(isShowing => !isShowing);
  }

  const { keys } = useKeyboardShortcut({
    id: 'TOGGLE_CLICK_TO_SHOW',
    handler: toggle,
    
  });

  // useHotkeys(SHORTCUT, () => setIsShowing(!isShowing), [isShowing]);

  const idButton = generateId();
  const idPanel = generateId();

  return (
    <div>
      <button
        id={idButton}
        aria-controls={idPanel}
        aria-expanded={isShowing}
        onClick={toggle}>{trigger} ({keys})</button>
      <div
        id={idPanel}
        aria-labelledby={idButton}
        hidden={!isShowing}
      >
        {children}
      </div>
    </div>
  )
}