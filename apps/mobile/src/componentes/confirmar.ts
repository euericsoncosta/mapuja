import { Alert } from 'react-native';

/** Pergunta antes de uma ação destrutiva. Resolve true só se o estudante confirmar. */
export function confirmar(titulo: string, mensagem: string, acao: string): Promise<boolean> {
  return new Promise((resolver) => {
    Alert.alert(
      titulo,
      mensagem,
      [
        { text: 'Cancelar', style: 'cancel', onPress: () => resolver(false) },
        { text: acao, style: 'destructive', onPress: () => resolver(true) },
      ],
      { cancelable: true, onDismiss: () => resolver(false) },
    );
  });
}
