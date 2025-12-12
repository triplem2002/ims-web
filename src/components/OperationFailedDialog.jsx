import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  Box
} from "@mui/material";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";

export default function OperationFailedDialog({ open, onClose, message }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <ErrorOutlineIcon color="error" fontSize="large" />
        Operation Failed
      </DialogTitle>

      <DialogContent dividers>
        <Typography variant="body1">
          {message || "An unexpected error occurred. Please try again."}
        </Typography>
      </DialogContent>

      <DialogActions>
        <Button variant="contained" color="error" onClick={onClose}>
          OK
        </Button>
      </DialogActions>
    </Dialog>
  );
}