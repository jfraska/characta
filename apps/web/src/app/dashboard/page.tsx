import { ChartAreaInteractive } from "@repo/ui/components/container/chart-area-interactive";
import { DataTable } from "@repo/ui/components/container/data-table";
import { SectionCards } from "@repo/ui/components/container/section-cards";

import data from "./data.json";

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          <SectionCards />
          <div className="px-4 lg:px-6">
            <ChartAreaInteractive />
          </div>
          <DataTable data={data} />
        </div>
      </div>
    </div>
  );
}
