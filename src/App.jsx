import { useDispatch, useSelector } from "react-redux";
import CartContainer from "./components/CartContainer";
import Navbar from "./components/Navbar";
import { useEffect } from "react";
import { calculateTotals } from "./feature/cart/cartSlice";

function App() {
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state) => state.cart)
  console.log(cartItems);
  useEffect(() => {
    dispatch(calculateTotals())
  }, [cartItems])
  return <main>

    <Navbar />
    <CartContainer />
  </main>;
}
export default App;
