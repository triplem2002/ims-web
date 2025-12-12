import { useState } from "react";
import { Box, TextField, Button, Paper, Typography, Snackbar, Alert } from "@mui/material";

export default function NewWarehouseForm({ onClose, onAdded }) {
  const [formData, setFormData] = useState({ name: "", location: "", maxCapacity: "" });
  const [error, setError] = useState(null);
  const [showError, setShowError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNewWarehouse = async () => {
  const maxCapacity = parseInt(formData.maxCapacity);

  if (!formData.name || !formData.location || Number.isNaN(maxCapacity)) {
    setError("Please fill in all fields with valid values");
    setShowError(true);
    return;
  }

  const newWarehouse = {
    name: formData.name,
    location: formData.location,
    maxCapacity: maxCapacity,
  };

  try {
    const response = await fetch("http://localhost:8080/warehouses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newWarehouse),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(text || "Operation failed");
    }

    const result = await response.json();
    console.log("Warehouse created:", result);

    onAdded();
    onClose();
  } catch (err) {
    console.error(err);
    setError(err.message);
    setShowError(true);

  }
};

    return (
    <>
        {/* Backdrop */}
        <Box
        onClick={onClose}
        sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            bgcolor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
        }}
        >
        {/* Form */}
        <Paper
            elevation={3}
            onClick={(e) => e.stopPropagation()}
            sx={{ padding: 4, width: 400, display: "flex", flexDirection: "column", gap: 2 }}
        >
            <Typography variant="h6">Create New Warehouse</Typography>
            <TextField label="Name" name="name" value={formData.name} onChange={handleChange} fullWidth />
            <TextField label="Location" name="location" value={formData.location} onChange={handleChange} fullWidth />
            <TextField
            label="Max Capacity"
            name="maxCapacity"
            type="number"
            value={formData.maxCapacity}
            onChange={handleChange}
            fullWidth
            />
            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
            <Button variant="outlined" color="primary" onClick={onClose}>
                Cancel
            </Button>
            <Button variant="contained" color="primary" onClick={handleNewWarehouse}>
                Done
            </Button>
            </Box>
        </Paper>
        </Box>

        {/* Error Snackbar */}
        <Snackbar
        open={showError}
        autoHideDuration={6000}
        onClose={() => setShowError(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
        <Alert onClose={() => setShowError(false)} severity="error" sx={{ width: "100%" }}>
            {error}
        </Alert>
        </Snackbar>
    </>
    );
}