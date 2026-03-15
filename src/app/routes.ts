import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Dashboard } from "./components/Dashboard";
import { TeamMembers } from "./components/TeamMembers";
import { AttendanceHistory } from "./components/AttendanceHistory";
import { MemberDetail } from "./components/MemberDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Dashboard },
      { path: "team", Component: TeamMembers },
      { path: "history", Component: AttendanceHistory },
      { path: "member/:id", Component: MemberDetail },
    ],
  },
]);
