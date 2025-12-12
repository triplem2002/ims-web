import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Box
} from "@mui/material";

export default function TransferDialog({open, onClose, item, warehouses, onTransfer, sourceId
}) {

  const [destinationId, setDestinationId] = useState("");

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Transfer Item</DialogTitle>

      <DialogContent dividers>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>

          <TextField
            fullWidth
            label="Source Warehouse"
            value={
              warehouses.find(w => w.warehouseId === sourceId)?.name || ""
            }
            disabled
          />

          <TextField
            fullWidth
            label="Destination Warehouse"
            select
            value={destinationId}
            onChange={(e) => setDestinationId(e.target.value)}
          >
            {warehouses
              .filter((w) => w.warehouseId !== sourceId)
              .map((w) => (
                <MenuItem key={w.warehouseId} value={w.warehouseId}>
                  {w.name}
                </MenuItem>
              ))}
          </TextField>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          disabled={!destinationId}
          onClick={() => {
            onTransfer(item, sourceId, destinationId);
          }}
        >
          Transfer
        </Button>
      </DialogActions>
    </Dialog>
  );
}