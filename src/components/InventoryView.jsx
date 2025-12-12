import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Box
} from "@mui/material";

import ItemManager from "./ItemManager";
import TransferDialog from "./TransferDialog";

export default function InventoryView({ open, onClose, warehouse, onItemsModified, warehouses }) {
  
  const [itemManagerOpen, setItemManagerOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [transferOpen, setTransferOpen] = useState(false);
  const [transferItem, setTransferItem] = useState(null);

  if (!warehouse) return null;

  const handleSaveItem = (item) => {
  fetch(`http://localhost:8080/items/${item.itemId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(item),
  })
    .then(res => res.json())
    .then(() => {
      onItemsModified();
  })
    .catch(err => console.error(err));
};

const handleDeleteItem = (itemId) => {
  fetch(`http://localhost:8080/items/${itemId}`, { method: "DELETE" })
    .then(() => {
      onItemsModified();
      onClose();
  })
    .catch(err => console.error(err));
};

const handleTransferItem = (item) => {
  console.log("Transfer item", item);
  setTransferItem(item);
  setTransferOpen(true);
  onItemsModified();
  onClose();
};

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          {warehouse.name} — Inventory
        </DialogTitle>


        <DialogContent dividers>

          <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 2 }}>
            <Button variant="outlined" onClick={()=>{}/*() => onAddInventory?.(warehouse)*/}>
              Add Items
            </Button>
          </Box>

          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>Item Name</strong></TableCell>
                  <TableCell><strong>SKU</strong></TableCell>
                  <TableCell><strong>Quantity</strong></TableCell>
                  <TableCell><strong>Location</strong></TableCell>
                  <TableCell><strong></strong></TableCell>

                </TableRow>
              </TableHead>
              <TableBody>
                {warehouse.items.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>{item.name}</TableCell>
                    <TableCell>{item.sku}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.storageLocation}</TableCell>
                    <TableCell>
                      <Button 
                      variant="contained" 
                      size="small"
                      onClick={() => {
                        setSelectedItem(item);
                        setItemManagerOpen(true);
                      }}
                      >
                            Manage
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </DialogContent>

        <Button onClick={onClose} sx={{ m: 2 }} variant="outlined">
          Close
        </Button>
      </Dialog>
      <ItemManager
        open={itemManagerOpen}
        onClose={() => setItemManagerOpen(false)}
        item={selectedItem}
        onSave={handleSaveItem}
        onDelete={handleDeleteItem}
        onTransfer={handleTransferItem}
      />
      <TransferDialog
      open={transferOpen}
      onClose={() => setTransferOpen(false)}
      item={transferItem}
      warehouses={warehouses}
      sourceId={selectedItem}
      onTransfer={(item, sourceId, destId) => {

      fetch("http://localhost:8080/inventory/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemId: item.itemId,
          sourceWarehouseId: sourceId,
          destinationWarehouseId: destId,
        }),
      })
        .then(() => {
          setTransferOpen(false);
          onItemsModified();
        })
        .catch(console.error);
    }}
  />   
</>

);
}