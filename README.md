# Routine CLI

CLI open-source para automatizar rotinas locais, como organizar arquivos por tipo e gerar relatorios de uma pasta.

## Stack

- Node.js
- TypeScript
- Commander
- Fast Glob
- Vitest

## Instalacao Local

```bash
npm install
npm run build
npm link
```

Depois disso, o comando fica disponivel como:

```bash
routine --help
```

## Uso Sem Instalar Globalmente

```bash
npm run dev -- --help
npm run dev -- report .
npm run dev -- organize ./Downloads --dry-run
```

## Comandos

### Gerar relatorio

```bash
routine report ./minha-pasta
```

Mostra quantidade de arquivos, tamanho total e distribuicao por extensao.

### Organizar arquivos

```bash
routine organize ./minha-pasta --dry-run
```

O modo `--dry-run` mostra o que seria movido, sem alterar os arquivos.

Para mover de verdade:

```bash
routine organize ./minha-pasta
```

## Configuracao

Voce pode criar um arquivo JSON com grupos personalizados:

```json
{
  "organize": {
    "images": ["jpg", "png", "webp"],
    "documents": ["pdf", "docx", "txt"],
    "archives": ["zip", "rar"]
  }
}
```

E usar:

```bash
routine organize ./minha-pasta --config .routine.json --dry-run
```

## Estrutura

```txt
src/
  commands/
    organize.ts
    report.ts
  lib/
    format.ts
    organize.ts
    report.ts
  config.ts
  index.ts
  types.ts
tests/
  fixtures/
  format.test.ts
  organize.test.ts
```

## Roadmap

- Adicionar compactacao de arquivos antigos.
- Gerar relatorios em Markdown.
- Criar comando para limpar arquivos duplicados.
- Publicar no NPM.
- Adicionar GitHub Actions para rodar testes automaticamente.
