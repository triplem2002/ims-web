import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box
} from "@mui/material";

export default function AddItemDialog({ open, onClose, onAdd }) {
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [storageLocation, setStorageLocation] = useState("");

  const handleSubmit = () => {
    if (!name.trim() || !sku.trim() || quantity <= 0) return;

    onAdd({
      name,
      sku,
      quantity,
      storageLocation
    });

    // reset fields
    setName("");
    setSku("");
    setQuantity(1);
    setStorageLocation("");
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Add New Item</DialogTitle>

      <DialogContent dividers>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField label="Item Name" value={name} onChange={e => setName(e.target.value)} fullWidth />
          <TextField label="SKU" value={sku} onChange={e => setSku(e.target.value)} fullWidth />
          <TextField label="Quantity" type="number" value={quantity} onChange={e => setQuantity(parseInt(e.target.value))} fullWidth />
          <TextField label="Storage Location" value={storageLocation} onChange={e => setStorageLocation(e.target.value)} fullWidth />
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          Add
        </Button>
      </DialogActions>
    </Dialog>
  );
}