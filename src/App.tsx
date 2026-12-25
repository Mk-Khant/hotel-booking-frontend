import type { ReactNode } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import FooterComponent from "./components/FooterComponent";
import NavBarComponent from "./components/NavBarComponent";
import HomeComponent from "./components/HomeComponent";
import { isLoggedIn } from "./service/AuthService";
import LoginComponent from "./components/LoginComponent";
import RegisterComponent from "./components/RegisterComponent";
import RoomComponent from "./components/RoomComponent";
import CreateRoomComponents from "./components/CreateRoomComponents";
import EditRoomComponents from "./components/EditRoomComponents";
import BookingHistoryComponent from "./components/BookingHistoryComponent";
import BookingComponent from "./components/BookingComponent";
import ManageStaffComponent from "./components/ManageStaffComponent";

export default function App() {
  const AuthenticationGuard = ({ children }: { children: ReactNode }) => {
    if (!isLoggedIn()) {
      return <LoginComponent />;
    }
    return children;
  };

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <NavBarComponent />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<HomeComponent />} />
            <Route path="/rooms" element={<RoomComponent />} />
            <Route
              path="/admin-room"
              element={
                <AuthenticationGuard>
                  <CreateRoomComponents />
                </AuthenticationGuard>
              }
            />
            <Route
              path="/admin-staff"
              element={
                <AuthenticationGuard>
                  <ManageStaffComponent />
                </AuthenticationGuard>
              }
            />
            <Route
              path="/edit/:id"
              element={
                <AuthenticationGuard>
                  <EditRoomComponents />
                </AuthenticationGuard>
              }
            />
            <Route
              path="/booking-history"
              element={
                <AuthenticationGuard>
                  <BookingHistoryComponent />
                </AuthenticationGuard>
              }
            />
            <Route
              path="/booking/:roomId"
              element={
                <AuthenticationGuard>
                  <BookingComponent />
                </AuthenticationGuard>
              }
            />
            <Route path="/login" element={<LoginComponent />} />
            <Route path="/register" element={<RegisterComponent />} />
          </Routes>
        </div>
        <FooterComponent />
      </div>
    </BrowserRouter>
  );
}
