export const tradeTerms = {
  capacity: "100 Tons / Month",
  moq: "1 × 20\" FCL Container (18 Tons) or 1 × 40\" FCL Container (26 Tons)",
  payment: "T/T (Telegraphic Transfer) - 50% Deposit, 50% against B/L copy",
  incoterms: "FOB (Tanjung Perak Port, Surabaya, Indonesia) or CIF Worldwide",
  leadTime: "14 – 21 Days after deposit confirmation & packaging approval",
  loadingPort: "Tanjung Perak Port, Surabaya, Indonesia",
  containers: [
    {
      code: '20" FCL',
      payload: "18 Tons",
      label: "Standard Full Container Load",
      detail: "Ideal for trial orders and single-product shipments.",
    },
    {
      code: '40" FCL',
      payload: "26 Tons",
      label: "High-Volume Full Container Load",
      detail: "Best freight economics for repeat wholesale programs.",
    },
  ],
  incotermOptions: [
    {
      code: "FOB",
      title: "Free On Board — Tanjung Perak, Surabaya",
      detail:
        "Buyer arranges international shipping line and marine insurance from the port of loading.",
    },
    {
      code: "CIF",
      title: "Cost, Insurance & Freight — Destination Port",
      detail:
        "KCI coordinates ocean freight and marine insurance through to the buyer's destination port.",
    },
  ],
};
