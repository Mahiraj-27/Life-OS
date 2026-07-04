import { useState, useCallback } from 'react';

export const useConfirm = () => {
  const [state, setState] = useState({ open: false, cb: null });
  const confirm   = useCallback((cb)  => setState({ open: true, cb }), []);
  const onConfirm = useCallback(() => { state.cb?.(); setState({ open: false, cb: null }); }, [state]);
  const onCancel  = useCallback(() => setState({ open: false, cb: null }), []);
  return { isOpen: state.open, confirm, onConfirm, onCancel };
};
