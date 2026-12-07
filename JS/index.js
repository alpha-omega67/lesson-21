const orders = [
  {
    id: 1,
    customer: " Артём",
    status: "completed",
    city: "Алматы",
    products: [
      { name: "Ноутбук", category: "tech ", price: 350000, quantity: 1 },
      { name: "Мышка", category: "tech", price: 5000, quantity: 2 },
    ],
  },
  {
    id: 2,
    customer: "Эльман",
    status: "pending",
    city: "Тараз",
    products: [
      { name: "Кроссовки", category: "clothes", price: 35000, quantity: 2 },
      { name: "Футболка", category: "clothes", price: 8000, quantity: 3 },
    ],
  },
  {
    id: 3,
    customer: "Олег",
    status: "completed",
    city: "Алматы",
    products: [
      { name: "Телефон", category: "tech", price: 250000, quantity: 2 },
      { name: "Чехол", category: "accessories", price: 4000, quantity: 2 },
    ],
  },
  {
    id: 4,
    customer: "Юрий",
    status: "completed",
    city: "Алматы",
    products: [
      { name: "Клавиатура", category: "tech", price: 15000, quantity: 1 },
      { name: "Наушники", category: "tech", price: 25000, quantity: 2 },
    ],
  },
  {
    id: 5,
    customer: "Зафар",
    status: "cancelled",
    city: "Астана",
    products: [{ name: "Куртка", category: "clothes", price: 45000, quantity: 1 }],
  },
  {
    id: 6,
    customer: "Дима",
    status: "completed",
    city: "Тараз",
    products: [
      { name: "Монитор", category: "tech", price: 120000, quantity: 2 },
      { name: "Мышка", category: "tech", price: 5000, quantity: 3 },
    ],
  },
];

const updateOrders = orders.map((el) => {
  const totalPrice = el.products.reduce((acc, product) => {
    return acc + product.price * product.quantity;
  }, 0);

  const totalQuantity = el.products.reduce((acc, product) => {
    return acc + product.quantity;
  }, 0);

  return { ...el, totalPrice, totalQuantity }; // Добавление нового объекта в массив
});

const optOrders = updateOrders.filter((el) => {
  let buyerOpt = el.products.some((acc) => {
    return acc.quantity >= 2;
  });
  return el.status !== "cancelled" && buyerOpt;
});

console.log(optOrders);

const loveOrders = optOrders.map((el) => {
  return {
    name: el.customer,
    products: el.products.filter((acc) => {
      return acc.quantity >= 2;
    }),
  };
});

console.log(loveOrders);
