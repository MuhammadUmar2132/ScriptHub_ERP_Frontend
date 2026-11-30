import ModuleTableView from "@/components/shared/ModuleTableView";

const COLUMNS = ["Invoice #", "Client", "Amount", "Due Date", "Status"];

const ROWS = [
  [
    "INV-1087",
    "Apex Supplies",
    "₨ 245,000",
    "15 Dec 2026",
    "Sent"
  ],
  [
    "INV-1086",
    "TechVista Corp",
    "₨ 180,000",
    "10 Dec 2026",
    "Paid"
  ],
  [
    "INV-1085",
    "Green Energy Ltd",
    "₨ 320,000",
    "05 Dec 2026",
    "Overdue"
  ],
  [
    "INV-1084",
    "DataFlow Inc",
    "₨ 95,000",
    "01 Dec 2026",
    "Paid"
  ]
];

export default function InvoicesView() {
  return (
    <ModuleTableView
      title="Invoices & Billing"
      icon="🧾"
      description="Create, send, and track invoices for clients and vendors."
      columns={COLUMNS}
      rows={ROWS}
    />
  );
}
