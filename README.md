# 🅿️ Estacionamento

> Projeto desenvolvido como parte da formação **TypeScript Fullstack Developer** da [DIO](https://www.dio.me/).

---

## 📌 Sobre o projeto

Sistema simples de controle de estacionamento feito com TypeScript puro no frontend. Permite cadastrar veículos, registrar o horário de entrada e calcular o tempo de permanência ao remover o veículo — tudo persistido no `localStorage`.

---

## ✨ Funcionalidades

- ✅ Cadastro de veículo com nome e placa
- ✅ Registro automático do horário de entrada
- ✅ Listagem dos veículos no pátio
- ✅ Remoção com cálculo do tempo de permanência
- ✅ Persistência via `localStorage` (dados sobrevivem ao recarregar a página)

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| **TypeScript** | Linguagem principal |
| **HTML5** | Interface |
| **localStorage** | Persistência de dados |
| **TSLint** | Análise estática do código |

---

## 🚀 Como executar

**Pré-requisitos:** Node.js instalado.

```bash
# Instalar dependências
npm install

# Compilar o TypeScript
npm run build

# Abrir index.html no navegador
```

> O arquivo compilado é gerado em `dist/script.js` e referenciado diretamente pelo `index.html`.

---

## 📁 Estrutura

```
estacionamento/
├── src/
│   └── script.ts       # Lógica da aplicação
├── dist/
│   └── script.js       # Código compilado
├── index.html          # Interface
├── tsconfig.json       # Configuração do TypeScript
└── package.json
```

---

## 📚 Formação

Este projeto faz parte da trilha **TypeScript Fullstack Developer** oferecida pela [DIO (Digital Innovation One)](https://www.dio.me/), com foco em boas práticas de tipagem, organização de código e uso do TypeScript no ambiente web.

---

<p align="center">Feito com 💙 durante os estudos na DIO</p>
