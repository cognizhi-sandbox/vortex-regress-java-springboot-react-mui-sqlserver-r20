import { PageHeader } from "../components/PageHeader";
import { primaryAreas } from "../components/primaryAreas";

/** Placeholder inside the shell; the capability that builds the entry form replaces its body. */
export function RecordTimeEntryPage() {
  const area = primaryAreas.find((a) => a.key === "record-time-entry");
  return (
    <PageHeader
      title={area?.label ?? "Record a time entry"}
      description={area?.description ?? ""}
    />
  );
}
