import { ContactUs } from "../Component/StaticPage/ContactUs";
import { About } from "../Component/StaticPage/About";
export const staticPagesRoute = [
  {
    path: "/about",
    element: <About />,
  },
  {
    path:"/contact",
    element:<ContactUs/>
  },
];
