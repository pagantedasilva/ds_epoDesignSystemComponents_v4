import { BaseCustomProps } from '../../Utilities/SharedProps';
export interface ISharedOwnProps {
    config?: any;
    data?: any;
    disabled?: boolean;
    onReady?: any;
    onChange?: any;
    onFocus?: any;
    onBlur?: any;
    onError?: any;
}
declare type ISharedProps = ISharedOwnProps & BaseCustomProps;
declare type ISharedExternalProps = {};
export declare type ISmartProps = ISmartCustomProps & ISharedExternalProps;
export declare type ISmartCustomProps = ISmartOwnProps & ISharedProps;
export interface ISmartOwnProps {
}
export declare type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps;
interface ISmartOwnState {
}
export interface ISmartOwnStateToDummyProps {
}
export declare type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & ISharedExternalProps & IHandlers;
export interface IDummyOwnProps {
}
export interface IHandlers {
}
export {};
