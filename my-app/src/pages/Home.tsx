import React, { useState } from "react";
import { InputForm } from "../components/InputForm";
import { useCalculation } from "../hooks/useCalculation";
import { SettingValues, InputValues } from "../utils/types";
import { calculateResultPerItem } from "../utils/calculation"; // ※ファイルパスは適宜調整

import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";

interface HomeProps {
  setting: SettingValues;
}

interface CalculationRecord {
  id: number;
  input: InputValues;
  resultA: number;
  resultB: number;
  resultC: number;
  resultD: number;
  totalResult: number;
}

export const Home: React.FC<HomeProps> = ({ setting }) => {
  const [input, setInput] = useState<InputValues>({
    scoreA: 25000,
    scoreB: 25000,
    scoreC: 25000,
    scoreD: 25000,
  });
  const { resultA, resultB, resultC, resultD, totalResult } = useCalculation(
    input,
    setting,
  );

  const [records, setRecords] = useState<CalculationRecord[]>([]);
  const [nextId, setNextId] = useState<number>(1);

  // --- 確認モーダル用state（削除対象ID） ---
  const [deleteTargetId, setDeleteTargetId] = useState<number | null>(null);

  const handleCalculate = () => {
    const result = calculateResultPerItem(input, setting);

    const newRecord: CalculationRecord = {
      id: nextId,
      input: { ...input },
      resultA: result.resultA,
      resultB: result.resultB,
      resultC: result.resultC,
      resultD: result.resultD,
      totalResult: result.totalResult,
    };

    setRecords((prev) => [newRecord, ...prev]);
    setNextId((prev) => prev + 1);
  };

  // 削除ボタン押下 → 削除対象をセットしモーダル開く
  const handleClickDelete = (id: number) => {
    setDeleteTargetId(id);
  };

  // モーダルの「キャンセル」
  const handleCancelDelete = () => {
    setDeleteTargetId(null);
  };

  // モーダルの「削除確定」
  const handleConfirmDelete = () => {
    if (deleteTargetId !== null) {
      setRecords((prev) => prev.filter((record) => record.id !== deleteTargetId));
      setDeleteTargetId(null);
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 4, p: 2 }}>
      <InputForm input={input} onChange={setInput} />
      <Button
        variant="contained"
        sx={{ mt: 2, mb: 3 }}
        onClick={handleCalculate}
      >
        計算して履歴に追加
      </Button>
      <TableContainer component={Paper}>
        <Table aria-label="result history table" size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell align="right">Score A</TableCell>
              <TableCell align="right">Score B</TableCell>
              <TableCell align="right">Score C</TableCell>
              <TableCell align="right">Score D</TableCell>
              <TableCell align="right">Result A</TableCell>
              <TableCell align="right">Result B</TableCell>
              <TableCell align="right">Result C</TableCell>
              <TableCell align="right">Result D</TableCell>
              <TableCell align="right">Total Result</TableCell>
              <TableCell align="center">操作</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {records.map(
              ({
                id,
                input,
                resultA,
                resultB,
                resultC,
                resultD,
                totalResult,
              }) => (
                <TableRow key={id}>
                  <TableCell>{id}</TableCell>
                  <TableCell align="right">{input.scoreA}</TableCell>
                  <TableCell align="right">{input.scoreB}</TableCell>
                  <TableCell align="right">{input.scoreC}</TableCell>
                  <TableCell align="right">{input.scoreD}</TableCell>
                  <TableCell align="right">{resultA.toFixed(1)}</TableCell>
                  <TableCell align="right">{resultB.toFixed(1)}</TableCell>
                  <TableCell align="right">{resultC.toFixed(1)}</TableCell>
                  <TableCell align="right">{resultD.toFixed(1)}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: "bold" }}>
                    {totalResult.toFixed(1)}
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      aria-label="delete"
                      color="error"
                      size="small"
                      onClick={() => handleClickDelete(id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ),
            )}

            {records.length === 0 && (
              <TableRow>
                <TableCell colSpan={11} align="center" sx={{ py: 3 }}>
                  計算履歴がありません
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* --- 削除確認ダイアログ --- */}
      <Dialog
        open={deleteTargetId !== null}
        onClose={handleCancelDelete}
        aria-labelledby="delete-confirm-dialog-title"
      >
        <DialogTitle id="delete-confirm-dialog-title">削除の確認</DialogTitle>
        <DialogContent>
          <DialogContentText>
            本当にこの計算結果を削除してよいですか？削除したデータは復元できません。
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelDelete} color="primary">
            キャンセル
          </Button>
          <Button onClick={handleConfirmDelete} color="error" autoFocus>
            削除する
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
