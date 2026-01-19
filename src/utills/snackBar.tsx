import React from 'react';
import { Snackbar } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import { hideSnackbar } from '../features/snackBar/slice';
import { useAppSelector } from '../hooks/hook';
import { RootState } from '../store/store';


const GlobalSnackbar = () => {
  const dispatch = useDispatch();
  const { visible, message, type } = useAppSelector((state:RootState) => state.snackbar);

  const onDismissSnackBar = () => {
    dispatch(hideSnackbar());
  };

  // Customize color based on the type
  let bgColor = '#333'; // default
  switch (type) {
    case '':
      bgColor = 'green';
      break;
    case 'success':
      bgColor = 'green';
      break;
    case 'error':
      bgColor = 'red';
      break;
    case 'warning':
      bgColor = 'orange';
      break;
    case 'info':
      bgColor = 'blue';
      break;
  }

  return (
    <Snackbar
      visible={visible}
      onDismiss={onDismissSnackBar}
      duration={Snackbar.DURATION_SHORT}
      style={{ backgroundColor: bgColor }}
    >
      {message}
    </Snackbar>
  );
};

export default GlobalSnackbar;
