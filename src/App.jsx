import './App.css'
import { Toolbar } from '@mui/material'
import CardGrid from './components/CardGrid'
import PrimaryAppBar from './components/PrimaryAppBar'
import InventoryView from './components/InventoryView';
import EditWarehouseView from './components/EditWarehouseView';
import { useState, useEffect } from 'react';
 
function App() {
  const [warehouses, setWarehouses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedWarehouse, setSelectedWarehouse] = useState(null);
  const [inventoryViewOpen, setInventoryViewOpen] = useState(false);
  const [editViewOpen, setEditViewOpen] = useState(false);

  const buildWarehouses = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/warehouses");
      if (!res.ok) throw new Error("Failed to fetch warehouses");
      const data = await res.json();
      setWarehouses(data);
    } catch (err) {
      console.error("Error loading warehouses:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    buildWarehouses();
  }, []);

  const handleDetails = (warehouse) => {
    setSelectedWarehouse(warehouse);
    setInventoryViewOpen(true);
  };

  const handleEdit = (warehouse) => {
    setSelectedWarehouse(warehouse);
    setEditViewOpen(true);
  };

  const handleItemsModified = async () => {
    setInventoryViewOpen(false);
    await buildWarehouses();
    const updated = warehouses.find(
      w => w.warehouseId === selectedWarehouse.warehouseId
    );
    setSelectedWarehouse(updated);
    setTimeout(() => {
      setInventoryViewOpen(true);
    }, 0);
    console.out("Items Modified");
  };

  const handleDelete = async (warehouseId) => {
    try {
      await fetch(`http://localhost:8080/warehouses/${warehouseId}`, {
        method: "DELETE",
      });
      await buildWarehouses();
    } catch (err) {
      console.error("Error deleting warehouse:", err);
    }
  };

  const handleSave = async (updatedWarehouse) => {
    try {
      await fetch(`http://localhost:8080/warehouses/${updatedWarehouse.warehouseId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: updatedWarehouse.name,
          location: updatedWarehouse.location,
          maxCapacity: updatedWarehouse.maxCapacity,
        }),
      });
      await buildWarehouses();
    } catch (err) {
      console.error("Error updating warehouse:", err);
    }
  };

  if (loading) {
    return <div>Loading warehouses...</div>;
  }

  return (
    <div className="app">
      <PrimaryAppBar />
      <Toolbar />
      <CardGrid
        warehouses={warehouses}
        onDetails={handleDetails}
        onEdit={handleEdit}
        onAdded={buildWarehouses}
      />
      <InventoryView
        open={inventoryViewOpen}
        onClose={() => setInventoryViewOpen(false)}
        warehouse={selectedWarehouse}
        onItemsModified={() => handleItemsModified}
        warehouses={warehouses}
      />
      <EditWarehouseView
        open={editViewOpen}
        onClose={() => setEditViewOpen(false)}
        warehouse={selectedWarehouse}
        onDelete={handleDelete}
        onSave={handleSave}
      />
    </div>
  );
}

export default App;