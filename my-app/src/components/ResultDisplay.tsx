import React from 'react';
import { Box, Typography } from '@mui/material';

interface Props {
  resultA: number;
  resultB: number;
  resultC: number;
  resultD: number;
  totalResult: number;
}

export const ResultDisplay: React.FC<Props> = ({ resultA, resultB, resultC, resultD, totalResult }) => {
  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h6">Score A Result: {resultA.toFixed(1)}</Typography>
      <Typography variant="h6">Score B Result: {resultB.toFixed(1)}</Typography>
      <Typography variant="h6">Score C Result: {resultC.toFixed(1)}</Typography>
      <Typography variant="h6">Score D Result: {resultD.toFixed(1)}</Typography>
      <Typography variant="h5" sx={{ mt: 2, fontWeight: 'bold' }}>
        Total Result: {totalResult.toFixed(1)}
      </Typography>
    </Box>
  );
};
