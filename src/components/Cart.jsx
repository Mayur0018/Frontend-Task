const Cart = ({ cartItems }) => (
  <div className="p-4 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
    {cartItems.map(item => (
      <div key={item.id} className="border p-2 shadow rounded">
        <img src={item.image} className="h-40 mx-auto" />
        <h3 className="font-bold">{item.title}</h3>
        <p>{item.description.slice(0, 50)}</p>
        <p className="text-sm italic">Category: {item.category}</p>
      </div>
    ))}
  </div>
);
