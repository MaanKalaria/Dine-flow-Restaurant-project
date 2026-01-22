import React, { useState, useEffect } from 'react';
import { orderService } from '../../services/orderService';
import { useAuth } from '../../context/AuthContext';

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderService.getAll();
      if (!response.error) {
        setOrders(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      const response = await orderService.updateStatus(orderId, newStatus);
      if (!response.error) {
        fetchOrders(); // Refresh list
      } else {
        alert(response.message);
      }
    } catch (err) {
      alert('Failed to update order status');
    }
  };

  if (loading) return <div>Loading orders...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Orders</h2>
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Table</th>
            <th>Status</th>
            <th>Total Amount</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.OrderID}>
              <td>{order.OrderID}</td>
              <td>Table {order.TableNumber}</td>
              <td>{order.OrderStatus}</td>
              <td>${order.TotalAmount}</td>
              <td>
                {user.UserRole === 'chef' && (
                  <>
                    <button onClick={() => handleStatusUpdate(order.OrderID, 'preparing')}>
                      Start Preparing
                    </button>
                    <button onClick={() => handleStatusUpdate(order.OrderID, 'served')}>
                      Mark Served
                    </button>
                  </>
                )}
                {user.UserRole === 'cashier' && (
                  <button onClick={() => handleStatusUpdate(order.OrderID, 'paid')}>
                    Mark Paid
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderList;