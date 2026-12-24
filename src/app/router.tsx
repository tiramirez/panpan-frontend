import { createBrowserRouter } from "react-router";
import { paths } from "@/config/paths";
import Store from "./routes/store";
import Registration from "./routes/auth/sign-up";
import Login from "./routes/auth/login";
import Authenticator from "./routes/auth/authenticator";
import Catalog from "./routes/admin/catalog";
import Newsletter from "./routes/admin/newsletter";
import Layout from "./layout";

export const router = createBrowserRouter([
  {
    // Public storefront: its own header, no auth provider
    path: paths.home.path,
    element: <Store />,
  },
  {
    element: <Layout />,
    children: [
      {
        // Pathless guard: every child requires a logged-in user
        element: <Authenticator />,
        children: [
          {
            path: paths.admin.path,
            element: <Catalog />,
          },
          {
            path: paths.admin.newsletter.path,
            element: <Newsletter />,
          },
        ],
      },
      {
        path: paths.auth.register.path,
        element: <Registration />,
      },
      {
        path: paths.auth.login.path,
        element: <Login />,
      },
    ],
  },
]);
