interface EstimateRow {
  item: string;
  csi: string;
  description: string;
  qty: string;
  wastage: string;
  qtyWithWastage: string;
  unit: string;
  unitLaborHours: string;
  totalLaborCost: string;
  unitMaterialCost: string;
  totalMaterialCost: string;
  itemCost: string;
}

interface EstimateDivision {
  csi: string;
  title: string;
  tradeCost: string;
  rows: EstimateRow[];
}

const DIVISIONS: EstimateDivision[] = [
  {
    csi: "DIV-01",
    title: "General",
    tradeCost: "69,420",
    rows: [
      {
        item: "1",
        csi: "DIV-01",
        description: "Mobilization (Temporary Control & Facilities)",
        qty: "1",
        wastage: "0%",
        qtyWithWastage: "1",
        unit: "LS",
        unitLaborHours: "148.000",
        totalLaborCost: "11,840.00",
        unitMaterialCost: "11,500.00",
        totalMaterialCost: "11,500.00",
        itemCost: "23,340.00",
      },
      {
        item: "2",
        csi: "DIV-01",
        description: "Final Cleaning",
        qty: "1",
        wastage: "0%",
        qtyWithWastage: "1",
        unit: "LS",
        unitLaborHours: "97.500",
        totalLaborCost: "7,800.00",
        unitMaterialCost: "6,975.00",
        totalMaterialCost: "6,975.00",
        itemCost: "14,775.00",
      },
      {
        item: "3",
        csi: "DIV-01",
        description: "Project Management & Supervision",
        qty: "1",
        wastage: "0%",
        qtyWithWastage: "1",
        unit: "LS",
        unitLaborHours: "364.000",
        totalLaborCost: "29,120.00",
        unitMaterialCost: "2,185.00",
        totalMaterialCost: "2,185.00",
        itemCost: "31,305.00",
      },
    ],
  },
  {
    csi: "DIV-02",
    title: "Existing Conditions",
    tradeCost: "24,870",
    rows: [
      {
        item: "4",
        csi: "DIV-02",
        description: "Remove Existing Ceiling Tiles",
        qty: "3,920",
        wastage: "5%",
        qtyWithWastage: "4,116",
        unit: "SF",
        unitLaborHours: "0.030",
        totalLaborCost: "7,404.00",
        unitMaterialCost: "0.82",
        totalMaterialCost: "3,375.12",
        itemCost: "10,779.12",
      },
      {
        item: "5",
        csi: "DIV-02",
        description: "Remove Existing Drywall",
        qty: "620",
        wastage: "5%",
        qtyWithWastage: "651",
        unit: "SF",
        unitLaborHours: "0.035",
        totalLaborCost: "1,366.20",
        unitMaterialCost: "1.18",
        totalMaterialCost: "768.18",
        itemCost: "2,134.38",
      },
      {
        item: "6",
        csi: "DIV-02",
        description: "Remove Existing Door",
        qty: "14",
        wastage: "0%",
        qtyWithWastage: "14",
        unit: "EA",
        unitLaborHours: "1.800",
        totalLaborCost: "1,512.00",
        unitMaterialCost: "192.00",
        totalMaterialCost: "2,730.00",
        itemCost: "4,242.00",
      },
    ],
  },
];

export function EstimateSheet() {
  return (
    <div
      className="estimate-sheet-wrap"
      role="region"
      aria-label="Illustrative construction estimate sheet preview"
    >
      <table className="estimate-sheet">
        <thead>
          <tr>
            <th>
              ITEM
              <br />#
            </th>
            <th>
              CSI
              <br />
              SECT
            </th>
            <th className="col-desc">DESCRIPTION</th>
            <th>QTY.</th>
            <th>WASTAGE</th>
            <th>
              QTY WITH
              <br />
              WASTAGE
            </th>
            <th>UNIT</th>
            <th>
              UNIT LABOR
              <br />
              HOURS
            </th>
            <th>
              TOTAL
              <br />
              LABOR
              <br />
              COST
            </th>
            <th>
              UNIT
              <br />
              MATERIAL
              <br />
              COST
            </th>
            <th>
              TOTAL
              <br />
              MATERIAL
              <br />
              COST
            </th>
            <th>ITEM COST</th>
            <th>
              TRADE
              <br />
              COST
            </th>
          </tr>
        </thead>
        <tbody>
          {DIVISIONS.map((div) => (
            <DivisionGroup key={div.csi} division={div} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DivisionGroup({ division }: { division: EstimateDivision }) {
  return (
    <>
      <tr className="div-row">
        <td />
        <td className="div-code">{division.csi}</td>
        <td colSpan={9} className="div-title">
          {division.title}
        </td>
        <td colSpan={2} className="div-total">
          <span className="currency-pair">
            <span>$</span>
            <span>{division.tradeCost}</span>
          </span>
        </td>
      </tr>
      {division.rows.map((row) => (
        <tr key={row.item}>
          <td className="num-center">{row.item}</td>
          <td className="num-center">{row.csi}</td>
          <td className="col-desc">{row.description}</td>
          <td className="num-right">{row.qty}</td>
          <td className="num-center">{row.wastage}</td>
          <td className="num-right">{row.qtyWithWastage}</td>
          <td className="num-center">{row.unit}</td>
          <td className="num-right hl-yellow">{row.unitLaborHours}</td>
          <td className="num-right">
            <span className="currency-pair">
              <span>$</span>
              <span>{row.totalLaborCost}</span>
            </span>
          </td>
          <td className="num-right">
            <span className="currency-pair">
              <span>$</span>
              <span>{row.unitMaterialCost}</span>
            </span>
          </td>
          <td className="num-right hl-yellow">
            <span className="currency-pair">
              <span>$</span>
              <span>{row.totalMaterialCost}</span>
            </span>
          </td>
          <td className="num-right">
            <span className="currency-pair">
              <span>$</span>
              <span>{row.itemCost}</span>
            </span>
          </td>
          <td />
        </tr>
      ))}
    </>
  );
}
