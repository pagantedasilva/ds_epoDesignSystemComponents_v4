import { StyleObject } from "src/Themes";

export const navigationUtilitiesMenuButton = (isActive) => {
    return {
      backgroundColor: isActive ? 'var(--epods--color-corporate-cool-grey-35)' : 'unset'
    } as StyleObject
  }
  