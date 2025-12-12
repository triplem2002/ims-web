import { useState } from "react";
import { Card, CardContent, CardActions, Typography, IconButton} from "@mui/material";
import add from "../assets/add.svg";
import NewWarehouseForm from "./NewWarehouseForm";

export default function NewCard({ onAdded }) {
  
  const [formOpen, setFormOpen] = useState(false);
  
  return (
    <>
      <Card sx={{ height: "100%", width: 300, display: "flex", flexDirection: "column" }}>
  
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="h6">New Warehouse</Typography>
        </CardContent>

        <CardActions sx={{height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center"}}>
          <IconButton
            onClick={() => setFormOpen(true)}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              //height:"100%",
              
              borderColor: "primary.main"

            }}
            color="primary"
            icon="PlusIcon"
          >
            <img src={add} alt="plus-icon" style={{width:150, height:150}}/>
          </IconButton>
        </CardActions>
      </Card>
      {formOpen && <NewWarehouseForm onClose={() => setFormOpen(false)} onAdded={onAdded} />}
    </>
  );
}