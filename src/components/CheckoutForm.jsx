const CheckoutForm = ({ register, errors, onSubmit }) => {
  return (
    <div className="bg-white border-4 border-black p-8 neo-shadow">
      <h2 className="text-4xl font-black mb-8 uppercase text-blue-600">
        Shipping Info
      </h2>
      
      <form onSubmit={onSubmit} className="space-y-6">
        {/* NAME */}
        <div>
          <label className="block font-bold mb-2 uppercase">Full Name</label>
          <input 
            type="text" 
            {...register("name")} 
            className="w-full p-3 border-4 border-black font-bold focus:bg-yellow-100 focus:outline-none"
            placeholder="JOHN DOE"
          />
          {errors.name && (
            <p className="text-red-600 font-black mt-1 text-sm bg-red-100 inline-block px-2">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* EMAIL */}
        <div>
          <label className="block font-bold mb-2 uppercase">Email</label>
          <input 
            type="text" 
            {...register("email")}
            className="w-full p-3 border-4 border-black font-bold focus:bg-yellow-100 focus:outline-none"
            placeholder="JOHN@EXAMPLE.COM"
          />
          {errors.email && (
            <p className="text-red-600 font-black mt-1 text-sm bg-red-100 inline-block px-2">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* ADDRESS */}
        <div>
          <label className="block font-bold mb-2 uppercase">Address</label>
          <textarea 
            {...register("address")}
            rows="3"
            className="w-full p-3 border-4 border-black font-bold focus:bg-yellow-100 focus:outline-none"
            placeholder="123 STREET..."
          ></textarea>
           {errors.address && (
            <p className="text-red-600 font-black mt-1 text-sm bg-red-100 inline-block px-2">
              {errors.address.message}
            </p>
          )}
        </div>

        <button 
          type="submit" 
          className="w-full bg-black text-white font-black text-xl py-4 uppercase border-2 border-transparent hover:bg-yellow-300 hover:text-black hover:border-black hover:neo-shadow transition-all active:translate-y-1"
        >
          CONFIRM ORDER
        </button>
      </form>
    </div>
  );
};

export default CheckoutForm;