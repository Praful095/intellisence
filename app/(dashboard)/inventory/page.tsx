import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

// Temporary mock data until we wire up the Supabase fetch
const mockSubscriptions = [
  {
    id: 1,
    app: "Slack",
    category: "Communication",
    seats: 150,
    cost: 1250.0,
    renewal: "2024-11-01",
    status: "Active",
  },
  {
    id: 2,
    app: "Figma",
    category: "Design",
    seats: 12,
    cost: 180.0,
    renewal: "2024-10-15",
    status: "Active",
  },
  {
    id: 3,
    app: "Zoom",
    category: "Video Conferencing",
    seats: 50,
    cost: 750.0,
    renewal: "2024-12-01",
    status: "Inactive",
  },
  {
    id: 4,
    app: "Notion",
    category: "Productivity",
    seats: 150,
    cost: 1500.0,
    renewal: "2025-01-10",
    status: "Active",
  },
];

export default function InventoryPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
            SaaS Inventory
          </h1>
          <p className="text-sm text-zinc-500">
            Manage all your discovered applications and shadow IT.
          </p>
        </div>
        <Button className="bg-zinc-900 text-white hover:bg-zinc-800">
          <Plus className="mr-2 h-4 w-4" /> Add Subscription
        </Button>
      </div>

      {/* Inventory Table */}
      <div className="rounded-md border bg-white">
        <Table>
          <TableHeader>
            <TableRow className="bg-zinc-50/50">
              <TableHead className="font-semibold">Application</TableHead>
              <TableHead className="font-semibold">Category</TableHead>
              <TableHead className="text-right font-semibold">Seats</TableHead>
              <TableHead className="text-right font-semibold">
                Monthly Spend
              </TableHead>
              <TableHead className="font-semibold">Next Renewal</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockSubscriptions.map((sub) => (
              <TableRow key={sub.id}>
                <TableCell className="font-medium text-zinc-900">
                  {sub.app}
                </TableCell>
                <TableCell className="text-zinc-500">{sub.category}</TableCell>
                <TableCell className="text-right">{sub.seats}</TableCell>
                <TableCell className="text-right font-medium">
                  ${sub.cost.toFixed(2)}
                </TableCell>
                <TableCell className="text-zinc-500">{sub.renewal}</TableCell>
                <TableCell>
                  <Badge
                    variant={sub.status === "Active" ? "default" : "secondary"}
                    className={
                      sub.status === "Active"
                        ? "bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 shadow-none"
                        : "shadow-none"
                    }
                  >
                    {sub.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
