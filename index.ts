type DeliveryMethod = "pickup" | "courier";

interface Order {
  name: string;
  price: number;
  quantity: number;
  delivery: DeliveryMethod;
  urgent: boolean;
}

interface OrderCost {
  subtotal: number;
  delivery: number;
  urgency: number;
  total: number;
}

const PICKUP_DELIVERY_COST = 0;
const COURIER_DELIVERY_COST = 300;
const URGENT_SURCHARGE = 500;

function deliveryCost(method: DeliveryMethod): number {
  return method === "courier" ? COURIER_DELIVERY_COST : PICKUP_DELIVERY_COST;
}

function calculateOrder(order: Order): OrderCost {
  const subtotal = order.price * order.quantity;
  const delivery = deliveryCost(order.delivery);
  const urgency = order.urgent ? URGENT_SURCHARGE : 0;

  return { subtotal, delivery, urgency, total: subtotal + delivery + urgency };
}

function validateOrder(order: Order): string | null {
  if (order.name.trim() === "") {
    return "название не должно быть пустым";
  }

  if (!Number.isFinite(order.price) || order.price < 0) {
    return "цена должна быть неотрицательным конечным числом";
  }

  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0";
  }

  return null;
}

function printOrder(order: Order): void {
  const reason = validateOrder(order);

  if (reason !== null) {
    console.log(`Ошибка заказа «${order.name}»: ${reason}`);
    return;
  }

  const cost = calculateOrder(order);

  console.log(
    `${order.name} | подытог: ${cost.subtotal} | доставка: ${cost.delivery} | срочность: ${cost.urgency} | итого: ${cost.total}`,
  );
}

const orders: Order[] = [
  {
    name: "Набор стикеров",
    price: 250,
    quantity: 4,
    delivery: "pickup",
    urgent: false,
  },
  {
    name: "Футболка",
    price: 1200,
    quantity: 2,
    delivery: "courier",
    urgent: true,
  },
  {
    name: "Значок",
    price: 150,
    quantity: 0,
    delivery: "pickup",
    urgent: false,
  },
  {
    name: "Плакат",
    price: -100,
    quantity: 1,
    delivery: "courier",
    urgent: false,
  },
];

orders.forEach((order) => printOrder(order));
