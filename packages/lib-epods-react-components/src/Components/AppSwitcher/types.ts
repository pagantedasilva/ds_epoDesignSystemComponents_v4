export interface ISmartState { }

// Dummy and Smart shared props
export interface ISharedOwnProps { }
interface UserData {
    userId: string,
	userName: string,
	allProjects: string[],
	highlightedProjects: string[],
}

export interface ISharedExternalProps {
    /**
     * Unique identifier of a logged in user.
     */
    userId?: string;
    /**
     * 	Style class of the component.
     */
    className?: string;
    /**
     * 	Style class of the component.
     */
    itemCount?: number;
    /**
     * Template of the drag&drop.
     */
    items?: UserData;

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
