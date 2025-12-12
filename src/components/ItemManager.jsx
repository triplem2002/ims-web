import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  TextField,
  Button,
  Box,
  Snackbar,
  Alert
} from "@mui/material";
import { useState, useRef } from "react";

export default function ItemManager({ open, onClose, item, onSave, onDelete, onTransfer }) {
  const nameRef = useRef();
  const descRef = useRef();
  const categoryRef = useRef();
  const locationRef = useRef();

  const [error, setError] = useState("");
  const [showError, setShowError] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  if (!item) return null;

  const handleSave = () => {
    const updated = {
      ...item,
      name: nameRef.current.value.trim(),
      description: descRef.current.value.trim(),
      category: categoryRef.current.value.trim(),
      location: locationRef.current.value.trim(),
    };

    if (!updated.name) return triggerError("Item name is required.");
    if (!updated.category) return triggerError("Category is required.");
    if (!updated.location) return triggerError("Location is required.");

    onSave(updated);
    onClose();
  };

  const triggerError = (msg) => {
    setError(msg);
    setShowError(true);
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
        <DialogTitle>Manage Item</DialogTitle>

        <DialogContent dividers>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField label="Item Name" fullWidth defaultValue={item.name} inputRef={nameRef} />
            <TextField label="Description" fullWidth defaultValue={item.description} inputRef={descRef} />
            <TextField label="Category" fullWidth defaultValue={item.category} inputRef={categoryRef} />
            <TextField label="Location" fullWidth defaultValue={item.location} inputRef={locationRef} />
          </Box>

          <Box sx={{ mt: 3 }}>
            <Button color="primary" variant="outlined" onClick={() => {
              onTransfer(item);
              onClose();
            }}>
              Initiate Transfer
            </Button>
          </Box>

          <Box sx={{ mt: 3 }}>
            <Button color="error" variant="outlined" onClick={() => setDeleteConfirm(true)}>
              Delete Item
            </Button>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={deleteConfirm} onClose={() => setDeleteConfirm(false)}>
        <DialogTitle>Delete Item?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete <strong>{item.name}</strong>?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirm(false)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => {
              onDelete(item.itemId);
              setDeleteConfirm(false);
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
        autoHideDuration={5000}
        onClose={() => setShowError(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert onClose={() => setShowError(false)} severity="error">
          {error}
        </Alert>
      </Snackbar>
    </>
  );
}