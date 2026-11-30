import ModuleTableView from "@/components/shared/ModuleTableView";

const COLUMNS = ["Account Code", "Account Name", "Type", "Balance"];

const ROWS = [
  [
    "1001",
    "Cash in Bank",
    "Asset",
    "₨ 3,240,000"
  ],
  [
    "2001",
    "Accounts Payable",
    "Liability",
    "₨ 890,000"
  ],
  [
    "3001",
    "Revenue - Services",
    "Revenue",
    "₨ 5,120,000"
  ],
  [
    "4001",
    "Salaries Expense",
    "Expense",
    "₨ 2,180,000"
  ]
];

export default function AccountsView() {
  return (
    <ModuleTableView
      title="Chart of Accounts"
      icon="🏦"
      description="Manage general ledger, accounts receivable, and accounts payable."
      columns={COLUMNS}
      rows={ROWS}
    />
  );
}
