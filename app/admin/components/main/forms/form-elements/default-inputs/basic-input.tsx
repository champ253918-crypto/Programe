import { Field, FieldLabel } from "@/app/admin/components/ui/field";
import { Input } from "@/app/admin/components/ui/input";

export default function BasicInput() {
  return (
    <Field>
      <FieldLabel>Input</FieldLabel>
      <Input type="text" />
    </Field>
  );
}
