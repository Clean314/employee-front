import React from 'react';
import { Box } from '@mui/material';
import SalaryPredictionForm from '../components/SalaryPrediction/SalaryPredictionForm';

const SalaryPrediction = () => {
  return (
    <Box sx={{ p: 3, width: '100%', maxWidth: 600, mx: 'auto' }}>
      <SalaryPredictionForm />
    </Box>
  );
};

export default SalaryPrediction;