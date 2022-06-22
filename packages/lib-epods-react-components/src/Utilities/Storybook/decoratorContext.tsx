import * as React from 'react'

//type Action = { type: 'changelog', status: boolean } | { type: 'info', status: boolean } | { type: 'playground' } | { type: 'examples' } | { type: 'API' } | { type: 'Theme and layout' } | { type: 'States' } | { type: 'Variants' } | { type: 'Patterns' } | { type: 'all' }
type Action = { type: string, status?: boolean }
type Dispatch = (action: Action) => void
type State = { page: string, section?: string, changelog?: boolean, info?: boolean }
type DecoratorProviderProps = { children: React.ReactNode }

const DecoratorStateContext = React.createContext<
    { state: State; dispatch: Dispatch } | undefined
>(undefined)

function decoratorReducer(state: State, action: Action) {
    switch (action.type) {
        case 'playground': {
            return { ...state, page: "playground", section: "all" }
        }
        case 'examples': {
            return { ...state, page: "examples", section: "all" }
        }
        case 'API': {
            return { ...state, page: "API", section: "all" }
        }
        case 'overrides': {
            return { ...state, page: "overrides", section: "all" }
        }
        case 'all': {
            return { ...state, section: "all" }
        }
        case 'Theme and layout': {
            return { ...state, section: "Theme and layout" }
        }
        case 'States': {
            return { ...state, section: "States" }
        }
        case 'Variants': {
            return { ...state, section: "Variants" }
        }
        case 'Patterns': {
            return { ...state, section: "Patterns" }
        }
        case 'Filters': {
            return { ...state, section: "Filters" }
        }
        case 'Responsive': {
            return { ...state, section: "Responsive" }
        }
        case 'interactions': {
            return { ...state, section: "Interactions" }
        }
        case 'changelog': {
            return { ...state, changelog: action.status }
        }
        case 'info': {
            return { ...state, info: action.status }
        }
        default: {
            throw new Error(`Unhandled action`)
        }
    }
}

function DecoratorProvider({ children }: DecoratorProviderProps) {
    const [state, dispatch] = React.useReducer(decoratorReducer, { page: "playground", section: "all", changelog: false, info: false })
    // NOTE: you *might* need to memoize this value
    // Learn more in http://kcd.im/optimize-context
    const value = { state, dispatch }
    return (
        <DecoratorStateContext.Provider value={value}>
            {children}
        </DecoratorStateContext.Provider>
    )
}

function useDecorator() {
    const context = React.useContext(DecoratorStateContext)
    if (context === undefined) {
        throw new Error('useDecorator must be used within a DecoratorProvider')
    }
    return context
}

export { DecoratorProvider, useDecorator }
