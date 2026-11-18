"use client";

import { Field, FieldLabel } from "@/app/admin/components/ui/field";
import { FileInput } from "@/app/admin/components/ui/file-input";

export default function DefaultFileInput() {
  return (
    <Field>
      <FieldLabel>Upload file</FieldLabel>
      <FileInput />
    </Field>
  );
}
