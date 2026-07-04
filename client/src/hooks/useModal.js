import { useState, useCallback } from 'react';

export const useModal = (defaultData = null) => {
  const [state, setState] = useState({ open: false, data: defaultData });
  const openModal  = useCallback((data = null) => setState({ open: true,  data }), []);
  const closeModal = useCallback(()            => setState({ open: false, data: defaultData }), [defaultData]);
  return { ...state, openModal, closeModal };
};
