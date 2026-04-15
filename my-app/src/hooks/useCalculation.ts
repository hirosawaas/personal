import { useState, useEffect } from 'react';
import { InputValues, SettingValues } from '../utils/types';
import { calculateResult } from '../utils/calculation';

export function useCalculation(input: InputValues, setting: SettingValues) {
  const [result, setResult] = useState<number>(0);

  useEffect(() => {
    setResult(calculateResult(input, setting));
  }, [input, setting]);

  return result;
}
