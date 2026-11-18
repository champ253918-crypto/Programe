import { Field, FieldLabel } from "@/app/admin/components/ui/field";
import { Textarea } from "@/app/admin/components/ui/textarea";

export default function DisabledTextarea() {
  return (
    <Field>
      <FieldLabel className="text-gray-400 dark:text-gray-500">
        Description
      </FieldLabel>
      <Textarea placeholder="Enter a description..." rows={6} disabled />
    </Field>
  );
}
