import { useState } from 'react';

export default function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);
  const [loading, setLoading] = useState(false);

  const setValue = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const reset = () => {
    setValues(initialValues);
  };

  const isValid = () => {
    return Object.values(values).every((value) => value.trim() !== '');
  };

  return { values, setValue, reset, isValid, loading, setLoading };
}
