import gerado from './gerado.json';
import type { ConteudoGerado } from './tipos';

/** Conteúdo empacotado no app (funciona offline). Gerado por `npm run content`. */
export const conteudo = gerado as ConteudoGerado;
export * from './tipos';
export * from './situacao';
