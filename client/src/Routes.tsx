import { createBrowserRouter } from "react-router-dom";
import LoginPage from "./pages/login";
import RegisterPage from "./pages/register";
import Tasks from "./pages/tasks/tasks";
import NotFound from "./pages/NotFound";
import Protected from "./Protected";
export const router = createBrowserRouter(
  [
    // {
    //   path: "/",
    //   element: <Layout />,
    //   errorElement: <ErrorPage />,
    //   children: [
    //     {
    //       path: "/",
    //       element: <Jobs />,
    //     },
    //     {
    //       path: "/job/:id",
    //       element: <JobDetailsCard />,
    //     },
    //     {
    //       path: "/my-application",
    //       element: (
    //         <UserProtected>
    //           <AppliedJob />
    //         </UserProtected>
    //       ),
    //     },
    //     {
    //       path: "/my-jobs",
    //       element: (
    //         <AuthProtected>
    //           <MyJobs />
    //         </AuthProtected>
    //       ),
    //     },
    //     {
    //       path: "/saved",
    //       element: (
    //         <UserProtected>
    //           <SavedJob />
    //         </UserProtected>
    //       ),
    //     },
    //     {
    //       path: "/post",
    //       element: (
    //         <AdminProtected>
    //           <Post />
    //         </AdminProtected>
    //       ),
    //     },
    //     {
    //       path: "/my-jobs",
    //       element: (
    //         <AdminProtected>
    //           <MyJobsTable />
    //         </AdminProtected>
    //       ),
    //     },
    //     {
    //       path: "/company",
    //       element: (
    //         <AdminProtected>
    //           <CompanyTab />
    //         </AdminProtected>
    //       ),
    //     },
    //     {
    //       path: "/profile",
    //       element: (
    //         <UserProtected>
    //           <Profile />
    //         </UserProtected>
    //       ),
    //     },
    //     {
    //       path: "/profile/:id",
    //       element: (
    //         <AdminProtected>
    //           <Profile />
    //         </AdminProtected>
    //       ),
    //     },
    //     {
    //       path: "/personal",
    //       element: (
    //         <UserProtected>
    //           <Personal />
    //         </UserProtected>
    //       ),
    //     },
    //     {
    //       path: "/education",
    //       element: (
    //         <UserProtected>
    //           <Education />
    //         </UserProtected>
    //       ),
    //     },
    //     {
    //       path: "/education/:id",
    //       element: (
    //         <AdminProtected>
    //           <Education />
    //         </AdminProtected>
    //       ),
    //     },
    //     {
    //       path: "/experience",
    //       element: (
    //         <UserProtected>
    //           <Experience />
    //         </UserProtected>
    //       ),
    //     },
    //     {
    //       path: "/experience/:id",
    //       element: (
    //         <AdminProtected>
    //           <Experience />
    //         </AdminProtected>
    //       ),
    //     },
    //     {
    //       path: "/applicant/:id",
    //       element: (
    //         <AdminProtected>
    //           <Applicants />
    //         </AdminProtected>
    //       ),
    //     },
    //     {
    //       path: "/chat",
    //       element: (
    //         <AuthProtected>
    //           <Chat />
    //         </AuthProtected>
    //       ),
    //       children: [
    //         {
    //           path: "/chat/:id",
    //           element: <Room />,
    //         },
    //       ],
    //     },
    //   ],
    // },
    {
      path: "/",
      element: <LoginPage />,
    },
    {
      path: "/register",
      element: <RegisterPage />,
    },
    {
      path: "/task",
      element: (
        <Protected>
          <Tasks />
        </Protected>
      ),
    },
    {
      path: "/*",
      element: <NotFound />,
    },
  ],
  {
    future: {
      v7_skipActionErrorRevalidation: true,
      v7_fetcherPersist: true,
      v7_normalizeFormMethod: true,
      v7_partialHydration: true,
      v7_relativeSplatPath: true,
    },
  }
);
