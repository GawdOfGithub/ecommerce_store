const OrderSummary = ({ cartItems, totalPrice }) => {
  return (
    <div className="bg-yellow-300 border-4 border-black p-8 neo-shadow rotate-1 h-fit sticky top-24">
      <h3 className="text-2xl font-black mb-6 uppercase border-b-4 border-black pb-2">
        Order Summary
      </h3>
      
      <ul className="space-y-4 mb-6 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
        {cartItems.map((item) => (
          <li key={item.id} className="flex justify-between font-bold text-sm">
            <span className="truncate w-2/3">{item.title} (x{item.quantity})</span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </li>
        ))}
      </ul>

      <div className="flex justify-between text-3xl font-black border-t-4 border-black pt-4">
        <span>TOTAL</span>
        <span>${totalPrice.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default OrderSummary;