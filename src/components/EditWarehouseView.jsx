import { useRef, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
  Button,
  TextField,
  Box,
  Snackbar,
  Alert
} from "@mui/material";

export default function EditWarehouseView({ open, onClose, warehouse, onDelete, onSave }) {
  const nameRef = useRef();
  const locationRef = useRef();
  const maxCapacityRef = useRef();

  const [showError, setShowError] = useState(false);
  const [error, setError] = useState("");
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);

  if (!warehouse) return null;

  const handleSave = () => {
    const name = nameRef.current.value.trim();
    const location = locationRef.current.value.trim();
    const maxCapacity = parseInt(maxCapacityRef.current.value);

    if (!name) {
      setError("Warehouse name is required.");
      setShowError(true);
      return;
    }
    if (!location) {
      setError("Location is required.");
      setShowError(true);
      return;
    }
    if (isNaN(maxCapacity) || maxCapacity <= 0) {
      setError("Max capacity must be a valid positive number.");
      setShowError(true);
      return;
    }

    onSave({ ...warehouse, name, location, maxCapacity });
    onClose();
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Warehouse</DialogTitle>
        <DialogContent dividers>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              label="Warehouse Name"
              fullWidth
              defaultValue={warehouse.name}
              inputRef={nameRef}
            />
            <TextField
              label="Location"
              fullWidth
              defaultValue={warehouse.location}
              inputRef={locationRef}
            />
            <TextField
              label="Max Capacity"
              fullWidth
              type="number"
              defaultValue={warehouse.maxCapacity}
              inputRef={maxCapacityRef}
            />
          </Box>

          <Box sx={{ mt: 3 }}>
            <Button
              color="error"
              variant="outlined"
              onClick={() => setDeleteConfirmOpen(true)}
            >
              Delete Warehouse
            </Button>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} variant="outlined">Cancel</Button>
          <Button onClick={handleSave} variant="contained" color="primary">Save Changes</Button>
        </DialogActions>
      </Dialog>

      {/* Delete dialog */}
      <Dialog
        open={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
      >
        <DialogTitle>Delete Warehouse</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete <strong>{warehouse.name}</strong>? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => {
              onDelete(warehouse.warehouseId);
              setDeleteConfirmOpen(false);
              onClose();
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Error Snackbar */}
      <Snackbar
        open={showError}
        autoHideDuration={6000}
        onClose={() => setShowError(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setShowError(false)}
          severity="error"
          sx={{ width: "100%" }}
        >
          {error}
        </Alert>
      </Snackbar>
    </>
  );
}