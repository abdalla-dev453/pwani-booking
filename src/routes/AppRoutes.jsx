import { createBrowserRouter } from 'react-router-dom';

import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';

import HomePage from '../pages/HomePage';
import ListingsPage from '../pages/ListingsPage';
import ListingDetailPage from '../pages/ListingDetailPage';
import BookingPage from '../pages/BookingPage';
import BookingConfirmPage from '../pages/BookingConfirmPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';

import DashboardHome from '../pages/dashboard/DashboardHome';
import ProtectedRoute from '../components/shared/ProtectedRoute';
import ProfilePage from '../pages/dashboard/ProfilePage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },

      {
        path: 'listings',
        element: <ListingsPage />,
      },

      {
        path: 'listings/:id',
        element: <ListingDetailPage />,
      },

      {
        path: 'book/:id',
        element: <BookingPage />,
      },

      {
        path: 'booking/confirm',
        element: <BookingConfirmPage />,
      },

      {
        path: 'login',
        element: <LoginPage />,
      },

      {
        path: 'register',
        element: <RegisterPage />,
      },
    ],
  },

  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),  
        children: [
      {
        index: true,
        element: <DashboardHome />,
      },

      {
        path: 'profile',
        element: <ProfilePage />,
      },
    ],
  },
]);

export default router;