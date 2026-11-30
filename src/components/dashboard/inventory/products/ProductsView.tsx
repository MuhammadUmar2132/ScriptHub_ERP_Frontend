import ModuleTableView from "@/components/shared/ModuleTableView";

const COLUMNS = ["SKU", "Product Name", "Category", "Stock", "Price"];

const ROWS = [
  [
    "SKU-001",
    "Dell Latitude 5540",
    "IT Hardware",
    "24 units",
    "₨ 285,000"
  ],
  [
    "SKU-002",
    "HP LaserJet Pro",
    "Printers",
    "8 units",
    "₨ 65,000"
  ],
  [
    "SKU-003",
    "Ergonomic Desk Chair",
    "Furniture",
    "35 units",
    "₨ 18,500"
  ],
  [
    "SKU-004",
    "USB-C Docking Station",
    "Accessories",
    "52 units",
    "₨ 12,000"
  ]
];

export default function ProductsView() {
  return (
    <ModuleTableView
      title="Product Catalog"
      icon="📦"
      description="Manage products, SKUs, pricing, and stock levels."
      columns={COLUMNS}
      rows={ROWS}
    />
  );
}
