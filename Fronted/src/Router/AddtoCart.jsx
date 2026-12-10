import { AddtoCart } from "../Component/AddtoCart/AddtoCart";
import { Checkout } from "../Component/AddtoCart/Checkout";
export const AddtoCartRoute = [
  {
    path: "/MyCart",
    element: <AddtoCart />,
  },
  {
    path:"/checkout",
    element:<Checkout/>
  }
];
