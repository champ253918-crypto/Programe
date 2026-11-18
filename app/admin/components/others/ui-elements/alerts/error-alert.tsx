import { Alert, AlertDescription, AlertTitle } from "@/app/admin/components/ui/alert";
import { Link } from "@/app/admin/i18n/navigation";
import { OctagonAlertIcon } from "@/app/admin/icons";

export default function ErrorAlert() {
  return (
    <div className="space-y-4">
      <Alert variant="destructive" className="p-4">
        <OctagonAlertIcon className="size-5" />
        <AlertTitle>Error Message</AlertTitle>
        <AlertDescription>
          <p>Be cautious when performing this action.</p>
          <Link
            href="/"
            className="mt-3 inline-block text-sm font-medium text-gray-500 underline dark:text-gray-400"
          >
            Learn more
          </Link>
        </AlertDescription>
      </Alert>

      <Alert variant="destructive" className="p-4">
        <OctagonAlertIcon className="size-5" />
        <AlertTitle>Error Message</AlertTitle>
        <AlertDescription>
          Be cautious when performing this action.
        </AlertDescription>
      </Alert>
    </div>
  );
}
