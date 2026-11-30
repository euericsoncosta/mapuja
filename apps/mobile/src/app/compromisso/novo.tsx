import { router, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import { FormCompromisso } from '../../componentes/FormCompromisso';
import { Tela } from '../../componentes/Tela';
import { useDados } from '../../dados/DadosContext';
import { dataValida } from '../../dados/datas';
import type { TipoCompromisso } from '../../dados/esquema';
import { criarCompromisso } from '../../dados/operacoes';
import { texto } from '../../tema/tokens';

export default function NovoCompromisso() {
  const p = useLocalSearchParams<{ data?: string; titulo?: string; tipo?: string; hora?: string; itemId?: string }>();
  const { aplicar } = useDados();
  return (
    <Tela>
      <Text accessibilityRole="header" style={texto.titulo}>
        Novo compromisso
      </Text>
      <FormCompromisso
        inicial={{
          data: p.data && dataValida(p.data) ? p.data : undefined,
          titulo: p.titulo,
          tipo: p.tipo as TipoCompromisso | undefined,
          hora: p.hora ?? null,
          itemId: p.itemId ?? null,
        }}
        rotuloSalvar="Adicionar à agenda"
        aoSalvar={async (v) => {
          await aplicar((d) => criarCompromisso(d, v));
          router.back();
        }}
      />
    </Tela>
  );
}
