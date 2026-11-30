import { useNetworkState } from 'expo-network';

/** true só quando o aparelho informa que está sem conexão. Sem informação, considera conectado. */
export function useSemConexao(): boolean {
  const rede = useNetworkState();
  return rede.isConnected === false || rede.isInternetReachable === false;
}
