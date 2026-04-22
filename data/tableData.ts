
export interface TableRow {
  index: string
  value: number
}

export interface CalculatedRow {
  category: string
  formula: string
  result: number
}

export const table1Data: TableRow[] = [
  { index: "A1", value: 41 },
  { index: "A2", value: 18 },
  { index: "A3", value: 21 },
  { index: "A4", value: 63 },
  { index: "A5", value: 2 },
  { index: "A6", value: 53 },
  { index: "A7", value: 5 },
  { index: "A8", value: 57 },
  { index: "A9", value: 60 },
  { index: "A10", value: 93 },
  { index: "A11", value: 28 },
  { index: "A12", value: 3 },
  { index: "A13", value: 90 },
  { index: "A14", value: 39 },
  { index: "A15", value: 80 },
  { index: "A16", value: 88 },
  { index: "A17", value: 49 },
  { index: "A18", value: 60 },
  { index: "A19", value: 26 },
  { index: "A20", value: 77 },
]

export const getTable2Data = (): CalculatedRow[] => {
  const dataMap = new Map(table1Data.map(row => [row.index, row.value]))
  
  const a5 = dataMap.get("A5") || 0
  const a20 = dataMap.get("A20") || 0
  const a7 = dataMap.get("A7") || 0
  const a15 = dataMap.get("A15") || 0
  const a12 = dataMap.get("A12") || 0
  const a13 = dataMap.get("A13") || 0
  
  return [
    { category: "Alpha", formula: "A5 + A20", result: a5 + a20 },
    { category: "Beta", formula: "A15 / A7", result: Math.round((a15 / a7) * 100) / 100 },
    { category: "Charlie", formula: "A13 * A12", result: a13 * a12 },
  ]
}

