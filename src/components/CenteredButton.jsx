import { Button, Box } from '@mui/material';

export default function CenteredButton({text, onClick}) {
  return (

    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center', 
        alignItems: 'center',    
        height: '100px',          
        width: '100%',      
      }}
    >
      <Button variant="outlined" size="large" onClick={onClick}>
        {text}
      </Button>
    </Box>
  );
}