import ModuleTableView from "@/components/shared/ModuleTableView";

const COLUMNS = ["Claim #", "Employee", "Category", "Amount", "Status"];

const ROWS = [
  [
    "EXP-413",
    "Hamza Ali",
    "Travel",
    "₨ 15,000",
    "Pending"
  ],
  [
    "EXP-412",
    "Ayesha Khan",
    "Software License",
    "₨ 8,500",
    "Approved"
  ],
  [
    "EXP-411",
    "Zain Malik",
    "Office Supplies",
    "₨ 3,200",
    "Approved"
  ],
  [
    "EXP-410",
    "Fatima Noor",
    "Training Course",
    "₨ 25,000",
    "Under Review"
  ]
];

export default function ExpensesView() {
  return (
    <ModuleTableView
      title="Expense Claims"
      icon="💳"
      description="Submit and approve expense claims and reimbursements."
      columns={COLUMNS}
      rows={ROWS}
    />
  );
}
