
export type Order = {
  id: string;
  date: string;
  name: string;
  phone: string;
  city: string;
  address: string;
  pay: string;
  txn: string;
  lines: { name: string; qty: number; price: number; size?: string }[];
  total: number;
};

export const getOrders = (): Order[] => {
  try {
    return JSON.parse(localStorage.getItem("bazaarly-orders") || "[]");
  } catch {
    return [];
  }
};

export const saveOrder = (o: Order) =>
  localStorage.setItem("bazaarly-orders", JSON.stringify([o, ...getOrders()]));
