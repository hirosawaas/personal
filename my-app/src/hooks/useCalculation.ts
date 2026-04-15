import { useState, useEffect } from 'react';
import { InputValues, SettingValues } from '../utils/types';
import { calculateResultPerItem, CalculationResult } from '../utils/calculation';

export function useCalculation(input: InputValues, setting: SettingValues) {
  const [result, setResult] = useState<CalculationResult>({
    resultA: 0,
    resultB: 0,
    resultC: 0,
    resultD: 0,
    totalResult: 0,
  });

  useEffect(() => {
    const res = calculateResultPerItem(input, setting);
    setResult(res);
  }, [input, setting]);

  return result;
}
