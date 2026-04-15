import React, { useState } from 'react';
import { InputForm } from '../components/InputForm';
import { ResultDisplay } from '../components/ResultDisplay';
import { useCalculation } from '../hooks/useCalculation';
import { SettingValues, InputValues } from '../utils/types';
import { Box } from '@mui/material';

interface HomeProps {
  setting: SettingValues;
}

export const Home: React.FC<HomeProps> = ({ setting }) => {
  const [input, setInput] = useState<InputValues>({ scoreA: 0, scoreB: 0 });

  const result = useCalculation(input, setting);

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 4, p: 2 }}>
      <InputForm input={input} onChange={setInput} />
      <ResultDisplay result={result} />
    </Box>
  );
};
