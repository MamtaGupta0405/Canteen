import { createBrowserRouter } from "react-router-dom";
import { ProductManagementRoute } from "./ProductManagementRoute";
import { AddtoCartRoute } from "./AddtoCart";
import { CanteenOwnerRoute } from "./CanteenOwner";
import Authrouter from "./AuthRoute";
import { OrderRoute } from "./UserOrder";
import { staticPagesRoute } from "./StaticPages";
const router = createBrowserRouter([
  ...Authrouter,
  ...ProductManagementRoute,
  ...AddtoCartRoute,
  ...OrderRoute,
  ...CanteenOwnerRoute,
  ...staticPagesRoute
]);
export default router;
