import { Field, FieldLabel } from "@/app/admin/components/ui/field";
import { Input } from "@/app/admin/components/ui/input";

export default function DisabledInput() {
  return (
    <Field>
      <FieldLabel className="text-gray-400 dark:text-gray-500">
        Email
      </FieldLabel>
      <Input type="email" defaultValue="info@tailadmin.com" disabled />
    </Field>
  );
}
