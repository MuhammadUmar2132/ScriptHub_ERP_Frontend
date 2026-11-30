import ModuleTableView from "@/components/shared/ModuleTableView";

const COLUMNS = ["Employee", "Base Salary", "Deductions", "Bonus", "Net Pay"];

const ROWS = [
  [
    "Ayesha Khan",
    "₨ 180,000",
    "₨ 12,500",
    "₨ 20,000",
    "₨ 187,500"
  ],
  [
    "Hamza Ali",
    "₨ 150,000",
    "₨ 10,200",
    "₨ 10,000",
    "₨ 149,800"
  ],
  [
    "Fatima Noor",
    "₨ 140,000",
    "₨ 9,800",
    "₨ 15,000",
    "₨ 145,200"
  ],
  [
    "Zain Malik",
    "₨ 120,000",
    "₨ 8,400",
    "₨ 5,000",
    "₨ 116,600"
  ]
];

export default function PayrollView() {
  return (
    <ModuleTableView
      title="Payroll & Compensation"
      icon="💰"
      description="Process salary, deductions, bonuses, and payslips."
      columns={COLUMNS}
      rows={ROWS}
    />
  );
}
