import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { DADOS_VAZIOS, type DadosLocais } from './esquema';
import { apagarDados, carregarDados, ErroVersaoFutura, gravarDados } from './repositorio';

type Estado = { tipo: 'carregando' } | { tipo: 'erro'; mensagem: string } | { tipo: 'pronto' };

type Valor = {
  estado: Estado;
  dados: DadosLocais;
  recarregar: () => void;
  /** Aplica uma operação e grava no aparelho. Se a gravação falhar, desfaz e lança erro. */
  aplicar: (operacao: (d: DadosLocais) => DadosLocais) => Promise<void>;
  apagarTudo: () => Promise<void>;
};

const Contexto = createContext<Valor | null>(null);

export function DadosProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>({ tipo: 'carregando' });
  const [dados, setDados] = useState<DadosLocais>(DADOS_VAZIOS);
  const atual = useRef<DadosLocais>(DADOS_VAZIOS);
  const fila = useRef<Promise<void>>(Promise.resolve());

  const recarregar = useCallback(() => {
    setEstado({ tipo: 'carregando' });
    carregarDados()
      .then((d) => {
        atual.current = d;
        setDados(d);
        setEstado({ tipo: 'pronto' });
      })
      .catch((e) =>
        setEstado({
          tipo: 'erro',
          // Mensagem fixa: nunca inclui o conteúdo guardado.
          mensagem:
            e instanceof ErroVersaoFutura
              ? 'Seus dados foram gravados por uma versão mais nova do Mapuja. Atualize o app para não perder nada.'
              : 'Não foi possível ler seus dados guardados neste aparelho.',
        }),
      );
  }, []);

  useEffect(recarregar, [recarregar]);

  const aplicar = useCallback((operacao: (d: DadosLocais) => DadosLocais) => {
    const tarefa = fila.current.then(async () => {
      const antes = atual.current;
      const depois = operacao(antes);
      if (depois === antes) return;
      atual.current = depois;
      setDados(depois);
      try {
        await gravarDados(depois);
      } catch (e) {
        atual.current = antes;
        setDados(antes);
        throw e;
      }
    });
    fila.current = tarefa.catch(() => {});
    return tarefa;
  }, []);

  const apagarTudo = useCallback(async () => {
    await fila.current;
    await apagarDados();
    atual.current = DADOS_VAZIOS;
    setDados(DADOS_VAZIOS);
  }, []);

  return <Contexto.Provider value={{ estado, dados, recarregar, aplicar, apagarTudo }}>{children}</Contexto.Provider>;
}

export function useDados(): Valor {
  const v = useContext(Contexto);
  if (!v) throw new Error('useDados precisa estar dentro de DadosProvider');
  return v;
}
