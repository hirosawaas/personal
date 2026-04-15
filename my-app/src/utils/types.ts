export interface InputValues {
  scoreA: number;
  scoreB: number;
  scoreC: number;
  scoreD: number;
  // 必要に応じて拡張
}

export interface SettingValues {
  addValue1: number;
  addValue2: number;
  addValue3: number;
  addValue4: number;
  subtractValue: number;  // 新規項目：引く値
  divisionValue: number;  // 以前の設定を残す場合
}
