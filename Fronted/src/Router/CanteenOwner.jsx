import { ManageOrder } from "../Component/CanteenOwner/ManageOrder/ManageOrder";
import { CanteenDashboard } from "../Component/CanteenOwner/CanteenDashboard/CanteenDashboard";
export const CanteenOwnerRoute=[
    {
        path:"/manage-orders",
        element:<ManageOrder/>
    },
    {
        path:"/DashBoard",
        element:<CanteenDashboard/>
    }
]