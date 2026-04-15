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
  const [input, setInput] = useState<InputValues>({ scoreA: 25000, scoreB: 25000, scoreC: 25000, scoreD: 25000 });
  const { resultA, resultB, resultC, resultD, totalResult } = useCalculation(input, setting);

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 4, p: 2 }}>
      <InputForm input={input} onChange={setInput} />
      <ResultDisplay resultA={resultA} resultB={resultB} resultC={resultC} resultD={resultD} totalResult={totalResult} />
    </Box>
  );
};
