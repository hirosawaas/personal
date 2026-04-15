import { InputValues, SettingValues } from './types';

export interface CalculationResult {
  resultA: number;
  resultB: number;
  resultC: number;
  resultD: number;
  totalResult: number;
}

export function calculateResultPerItem(
  input: InputValues,
  setting: SettingValues
): CalculationResult {
  const calcA = (input.scoreA - 25000) / setting.divisionValue + setting.addValue1;
  const calcB = (input.scoreB - 25000) / setting.divisionValue + setting.addValue2;
  const calcC = (input.scoreC - 25000) / setting.divisionValue + setting.addValue3;
  const calcD = (input.scoreD - 25000) / setting.divisionValue + setting.addValue4;
  const total = calcA + calcB + calcC + calcD;

  return {
    resultA: calcA,
    resultB: calcB,
    resultC: calcC,
    resultD: calcD,
    totalResult: total,
  };
}
