import React from 'react';
import { TextField, Box, Typography } from '@mui/material';

interface Props {
  input: { scoreA: number; scoreB: number; scoreC: number; scoreD: number };
  onChange: (input: { scoreA: number; scoreB: number; scoreC: number; scoreD: number }) => void;
}

export const InputForm: React.FC<Props> = ({ input, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    onChange({
      ...input,
      [name]: Number(value),
    });
  };

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 4, p: 2, boxShadow: 3, borderRadius: 2 }}>
      <Typography variant="h5" component="h1" gutterBottom>
        点数入力
      </Typography>
      <TextField
        label="1着"
        name="scoreA"
        type="number"
        value={input.scoreA}
        onChange={handleChange}
        fullWidth
        sx={{ mt: 2 }}
      />
      <TextField
        label="2着"
        name="scoreB"
        type="number"
        value={input.scoreB}
        onChange={handleChange}
        fullWidth
        sx={{ mt: 2 }}
      />
      <TextField
        label="3着"
        name="scoreC"
        type="number"
        value={input.scoreC}
        onChange={handleChange}
        fullWidth
        sx={{ mt: 2 }}
      />
      <TextField
        label="4着"
        name="scoreD"
        type="number"
        value={input.scoreD}
        onChange={handleChange}
        fullWidth
        sx={{ mt: 2 }}
      />
    </Box>
  );
};
