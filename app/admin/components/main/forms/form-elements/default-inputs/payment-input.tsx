import { Field, FieldLabel } from "@/app/admin/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/app/admin/components/ui/input-group";
import { MastercardIcon } from "@/app/admin/icons";

export default function PaymentInput() {
  return (
    <Field>
      <FieldLabel>Input with Payment</FieldLabel>
      <InputGroup>
        <InputGroupAddon
          align="inline-start"
          className="self-stretch border-e border-gray-200 ps-3.5 pe-3 dark:border-gray-800"
        >
          <MastercardIcon className="h-5 w-auto" />
        </InputGroupAddon>
        <InputGroupInput type="text" placeholder="Card number" />
      </InputGroup>
    </Field>
  );
}
