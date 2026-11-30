import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { carregar, PADRAO, salvar, type PreferenciasSalvas } from './armazenamento';

type Estado =
  | { tipo: 'carregando' }
  | { tipo: 'erro'; mensagem: string }
  | { tipo: 'pronto'; preferencias: PreferenciasSalvas };

type Valor = {
  estado: Estado;
  preferencias: PreferenciasSalvas;
  recarregar: () => void;
  guardar: (p: Omit<PreferenciasSalvas, 'versao'>) => Promise<void>;
};

const Contexto = createContext<Valor | null>(null);

export function PreferenciasProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>({ tipo: 'carregando' });

  const recarregar = useCallback(() => {
    setEstado({ tipo: 'carregando' });
    carregar()
      .then((preferencias) => setEstado({ tipo: 'pronto', preferencias }))
      .catch(() => setEstado({ tipo: 'erro', mensagem: 'Não foi possível ler suas escolhas guardadas no aparelho.' }));
  }, []);

  useEffect(recarregar, [recarregar]);

  const guardar = useCallback(async (p: Omit<PreferenciasSalvas, 'versao'>) => {
    const salvo = await salvar(p);
    setEstado({ tipo: 'pronto', preferencias: salvo });
  }, []);

  const preferencias = estado.tipo === 'pronto' ? estado.preferencias : PADRAO;
  return <Contexto.Provider value={{ estado, preferencias, recarregar, guardar }}>{children}</Contexto.Provider>;
}

export function usePreferencias(): Valor {
  const v = useContext(Contexto);
  if (!v) throw new Error('usePreferencias precisa estar dentro de PreferenciasProvider');
  return v;
}
