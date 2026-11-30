import ModuleTableView from "@/components/shared/ModuleTableView";

const COLUMNS = ["Warehouse", "Location", "Total SKUs", "Capacity", "Utilization"];

const ROWS = [
  [
    "WH-Main",
    "Karachi",
    "142",
    "5,000 sqft",
    "78%"
  ],
  [
    "WH-North",
    "Islamabad",
    "86",
    "3,000 sqft",
    "62%"
  ],
  [
    "WH-South",
    "Lahore",
    "104",
    "4,000 sqft",
    "85%"
  ]
];

export default function WarehouseView() {
  return (
    <ModuleTableView
      title="Warehouse Management"
      icon="🏭"
      description="Track warehouses, stock movements, and inventory audits."
      columns={COLUMNS}
      rows={ROWS}
    />
  );
}
