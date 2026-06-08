import {Link} from 'react-router-dom'

const CartItem = (props) => {

    const {cartBook,onRemove} = props;

    const {image,title,quantity,price} = cartBook;

   // Frontend — pass the cart item's own _id
const removeItem = async () => {
  const id = cartBook._id; // ← cart document's own _id, not bookId._id
  const url = `https://bookstore-backend-xuej.onrender.com/cart/remove/${id}`;
  const options = {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  };
  const response = await fetch(url, options);
  onRemove(id); 
};

  return (
    <li className="flex p-3 border border-black my-2 flex items-center w-full h-40">
         <div>
            <img className="w-20" src={image} alt={title}/>
         </div>
         <div className="p-3">
            <h2 className="font-semibold">{title}</h2>
            <h4 className="mt-1">Quantity: <span className="font-semibold">{quantity}</span></h4>
            <h2 className="mt-1 font-semibold text-lg">{price} Rs</h2>
            <Link to="/placeorder">
            <button  className="bg-green-500 text-sm px-2 py-1 rounded cursor-pointer mt-1">Place Order</button>
             
            </Link>
         </div>
         {/* implement remove item using id */}
         <button onClick={removeItem} className="bg-red-400 px-2 py-1 text-sm ml-auto cursor-pointer rounded">Remove</button>
       </li>
  );
}

export default CartItem;
