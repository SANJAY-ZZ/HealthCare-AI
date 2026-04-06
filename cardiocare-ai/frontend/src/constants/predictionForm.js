export const FIELD_CONFIG = [
  { name: 'age', label: 'Age', type: 'number', min: 1, max: 120 },
  { name: 'sex', label: 'Gender', type: 'select', options: [{ value: 1, label: 'Male' }, { value: 0, label: 'Female' }] },
  {
    name: 'cp', label: 'Chest pain type', type: 'select', options: [
      { value: 0, label: 'Typical angina' }, { value: 1, label: 'Atypical angina' }, { value: 2, label: 'Non-anginal pain' }, { value: 3, label: 'Asymptomatic' },
    ],
  },
  { name: 'trestbps', label: 'Resting blood pressure', type: 'number', min: 60, max: 200 },
  { name: 'chol', label: 'Cholesterol', type: 'number', min: 100, max: 600 },
  { name: 'fbs', label: 'Fasting blood sugar', type: 'select', options: [{ value: 1, label: '> 120 mg/dl' }, { value: 0, label: '<= 120 mg/dl' }] },
  {
    name: 'restecg', label: 'Resting ECG', type: 'select', options: [
      { value: 0, label: 'Normal' }, { value: 1, label: 'ST-T wave abnormality' }, { value: 2, label: 'Left ventricular hypertrophy' },
    ],
  },
  { name: 'thalach', label: 'Max heart rate achieved', type: 'number', min: 60, max: 220 },
  { name: 'exang', label: 'Exercise induced angina', type: 'select', options: [{ value: 1, label: 'Yes' }, { value: 0, label: 'No' }] },
  { name: 'oldpeak', label: 'ST depression (oldpeak)', type: 'number', min: 0, max: 6, step: '0.1' },
  { name: 'slope', label: 'Slope of peak exercise ST', type: 'select', options: [{ value: 0, label: 'Upsloping' }, { value: 1, label: 'Flat' }, { value: 2, label: 'Downsloping' }] },
  { name: 'ca', label: 'Number of major vessels', type: 'select', options: [{ value: 0, label: '0' }, { value: 1, label: '1' }, { value: 2, label: '2' }, { value: 3, label: '3' }] },
  { name: 'thal', label: 'Thalassemia', type: 'select', options: [{ value: 1, label: 'Normal' }, { value: 2, label: 'Fixed defect' }, { value: 3, label: 'Reversible defect' }] },
]
