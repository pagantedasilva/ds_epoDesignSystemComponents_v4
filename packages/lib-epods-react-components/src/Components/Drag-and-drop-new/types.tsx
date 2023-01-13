export type DndTemplateTypes =
    | 'Vertical'
    | 'Horizontal'
    | 'Grid';

export interface DndTemplateOptions {
    layout?: string;
}

export type DndTemplate =
    | 'Vertical'
    | 'Horizontal'
    | 'Grid';

export interface ISmartState { }

// Dummy and Smart shared props
export interface ISharedOwnProps { }

export interface ISharedExternalProps {
    /**
     * Unique identifier of the element.
     */
    id?: string;
    /**
     * 	Style class of the component.
     */
    className?: string;
    /**
     * Template of the drag&drop.
     */
    dndTemplate?: DndTemplateTypes;

} // External libraries props shared between smart and dummy

type ISharedProps = ISharedOwnProps & ISharedExternalProps;

// Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
// export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;

export interface ISmartOwnProps {
    // Props to pass and be only used by smart component
}

export interface ISmartOwnStateToDummyProps {
    // Smart state to be passed to dummy through its props
}

// Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
    // Props needed only by the dummy component
    rootref?: any;
}

// Types for event handlings
export interface IHandlers { }
