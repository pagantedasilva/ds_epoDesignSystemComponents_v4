import { KeyboardShortcutState } from "../../redux/types";

export type TItem = {
    id: string;
    name: string; 
    isDesactivatable: boolean;
    isOverridable: boolean;
    hasConflict: boolean;
}

export type TUpdateShortcutView = { 
    parentId?: string,
    item: KeyboardShortcutState, 
    setSavedNotification: (value: string) => void, 
    setResetShortcut: (value: TResetShortcut) => void, 
    setFeedbackType: (value: string | null) => void 
}

export type TResetShortcut = { isReset: boolean, shortcutName: string }

export enum TView { 
    UPDATE="update", 
    READ="read"
};