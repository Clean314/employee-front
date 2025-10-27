import React, { useState } from 'react';
import {
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Box,
  CircularProgress,
} from '@mui/material';

const SalaryPredictionForm = () => {
  const [yearsOfExperience, setYearsOfExperience] = useState('');
  const [predictedSalary, setPredictedSalary] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setPredictedSalary(null);
    
    try {
      // AWS 엔드포인트 요청
      // const response = await axios.post('YOUR_AWS_ENDPOINT', {
      //   years: parseFloat(yearsOfExperience)
      // });
      // setPredictedSalary(response.data.prediction);
      
      // 테스트
      await new Promise(resolve => setTimeout(resolve, 2000));
      setPredictedSalary(yearsOfExperience * 1000 + 3000);
    } catch (error) {
      console.error('Error predicting salary:', error);
      alert('급여 예측 중 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          급여 예측
        </Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="근무 년수"
            type="number"
            value={yearsOfExperience}
            onChange={(e) => setYearsOfExperience(e.target.value)}
            margin="normal"
            required
            inputProps={{ min: 0, step: 0.5 }}
          />
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            disabled={isLoading}
            sx={{ mt: 2 }}
          >
            {isLoading ? <CircularProgress size={24} color="inherit" /> : '예측하기'}
          </Button>
        </Box>
        {isLoading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
            <Typography variant="h6" color="primary">
              예측 중...
            </Typography>
          </Box>
        )}
        {!isLoading && predictedSalary && (
          <Typography variant="h6" sx={{ mt: 2 }}>
            예측 연봉: {new Intl.NumberFormat('ko-KR').format(predictedSalary)}$
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default SalaryPredictionForm;