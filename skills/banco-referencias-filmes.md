---
name: banco-referencias-filmes
description: Banco de referências para os filmes de alix. Ao chamar esta skill, ler este arquivo e perguntar qual estilo de vídeo ele quer criar antes de qualquer produção.
---

# Banco de referências — filmes

## Regra de abertura (pedido de alix, 24/12/2026)
Quando esta skill for chamada:
1. Ler este arquivo inteiro.
2. Perguntar a alix: **qual é o estilo de vídeo que você quer criar?**
3. Só depois de ele escolher, consultar o estilo correspondente e produzir.

## Estilos guardados
- **Gorila gigante / cidade à beira-mar** — 8 planos, 30 s, cortes secos.
  Identidade em `~/workspace/threejs-anim/estilo.md`. Blockout Three.js:
  gigante laranja, torre vermelha, filhote azul, cidade cinza, formas simples sem textura.
  Fichas: rosto frente/lado, corpo frente/lado sem cabeça, costas-morro, filhote, torre, cidade.
  Regra: MP4 do rascunho NÃO sobe para o modelo de vídeo (senão ele copia o boneco de blocos);
  sobem só o texto de especificações + fichas.
- **Tóquio — Um dia em Tóquio** — 8 planos, 30 s, drama japonês anos 90, 35 mm,
  luz da manhã, courier Rin + caixa de madeira com cordão vermelho + relógio de bolso.
- **Tóquio — A pipa** — 8 planos, 30 s, mesmo dia fim de tarde dourado,
  Rin + Haru + pipa de papel branca com rabo vermelho de 4 m.

## Método (vale para todo filme novo)
1. Preparar computador: Three.js + exportação MP4 + FFmpeg (feito em ~/workspace/threejs-anim).
2. Tirar estilo de 3 vídeos de referência → valores numéricos em estilo.md;
   consultar estilo.md antes de toda animação nova e manter a identidade.
3. Rascunho 3D em formas simples, 1 cor por elemento, planos com lente/altura/movimento
   e ação segundo a segundo. Ajustes pedidos em números ("câmera a 2 m"), nunca "um pouco".
4. Fichas de personagem/cenário: corpo sem cabeça, rosto em ficha separada;
   da segunda ficha em diante, enviar a primeira imagem junto como referência.
5. Do rascunho ao pedido de vídeo: especificações por plano (tempo, câmera, quadro,
   ação, fim, luz, som) usando estilo.md. Contagem estrita de personagens/objetos.
6. Sem texto na tela, sem música, sem narração, salvo o estilo pedir o contrário.
