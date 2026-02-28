import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import TemporaryDrawer from '../UiDrawer/UiDrawer';
import { SpanningTable } from '../VirtualizedTable/VirtualizedTable';
import { PaginationRounded } from '../Pagination/Pagination';

const SimpleContainer = () => {
  return (
    <React.Fragment>
      <CssBaseline />
      <Container maxWidth="lg">
        <TemporaryDrawer />
        <Box sx={{ 
            bgcolor: '#cfe8fc',
             height: '100vh',
             marginTop: 2,
             padding: '0 1rem',
             display: 'flex',
             justifyContent: 'center',
             alignItems: 'center', 
                flexDirection: 'column',
             }} >
        <SpanningTable/>
        <PaginationRounded/>
            </Box>
      </Container>
    </React.Fragment>
  );
}
export default SimpleContainer