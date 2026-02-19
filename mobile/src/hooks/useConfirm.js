import { Alert, Platform } from 'react-native';

export default function useConfirm() {
  const confirm = async (title, message) => {
    if (Platform.OS === 'web') {
      return window.confirm(message);
    }

    return new Promise((resolve) => {
      Alert.alert(title, message, [
        { text: 'Cancelar', style: 'cancel', onPress: () => resolve(false) },
        { text: 'Confirmar', style: 'destructive', onPress: () => resolve(true) },
      ]);
    });
  };

  const alert = (title, message) => {
    if (Platform.OS === 'web') {
      window.alert(message);
    } else {
      Alert.alert(title, message);
    }
  };

  return { confirm, alert };
}
