import { View } from './view';
import DivisionAllocationInternal from './PreviousActions/Components/DivisionAllocation';
import ConfirmClassInternal from './PreviousActions/Components/ConfirmClass';
import RemoveClassConfirmationInternal from './PreviousActions/Components/RemoveClassConfirmation';
import TransferProposeClassInternal from './PreviousActions/Components/TransferProposeClass';
import TransferInternal from './PreviousActions/Components/Transfer';
import ChangeLeadClassInternal from './PreviousActions/Components/ChangeLeadClass';
import ProposeAllocationInternal from './PreviousActions/Components/ProposeAllocation';
import ValidateAllocationInternal from './PreviousActions/Components/ValidateAllocation';
import RejectAllocationInternal from './PreviousActions/Components/RejectAllocation';

export const History = View;

export const DivisionAllocation = DivisionAllocationInternal;
export const ChangeLeadClass = ChangeLeadClassInternal;
export const RemoveClassConfirmation = RemoveClassConfirmationInternal;
export const ConfirmClass = ConfirmClassInternal;
export const TransferProposeClass = TransferProposeClassInternal;
export const Transfer = TransferInternal;
export const ProposeAllocation = ProposeAllocationInternal;
export const ValidateAllocation = ValidateAllocationInternal;
export const RejectAllocation = RejectAllocationInternal;
