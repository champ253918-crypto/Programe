import { Field, FieldLabel } from "@/app/admin/components/ui/field";
import { Textarea } from "@/app/admin/components/ui/textarea";

export default function DefaultTextarea() {
  return (
    <Field>
      <FieldLabel>Description</FieldLabel>
      <Textarea placeholder="Enter a description..." rows={6} />
    </Field>
  );
}
