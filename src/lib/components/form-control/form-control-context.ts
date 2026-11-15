import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from "react";

export interface FormControlContextValue {
  controlId: string;
  descriptionId: string | null;
  disabled: boolean;
  invalid: boolean;
  labelId: string | null;
  messageId: string | null;
  required: boolean;
  setDescriptionId: Dispatch<SetStateAction<string | null>>;
  setLabelId: Dispatch<SetStateAction<string | null>>;
  setMessageId: Dispatch<SetStateAction<string | null>>;
}

export const FormControlContext = createContext<FormControlContextValue | null>(null);

export function useFormControl(): FormControlContextValue | null {
  return useContext(FormControlContext);
}
