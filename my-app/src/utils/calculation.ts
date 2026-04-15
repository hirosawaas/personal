import { InputValues, SettingValues } from './types';

export function calculateResult(input: InputValues, setting: SettingValues): number {
  const sum = input.scoreA + input.scoreB + setting.addValue;
  if (setting.divisionValue === 0) {
    return 0; // 0除算回避
  }
  return sum / setting.divisionValue;
}
