# 🔗 Gerenciar Links das Abas

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-blue?logo=googlechrome)
![Version](https://img.shields.io/badge/Version-1.0-green)
![License](https://img.shields.io/badge/License-MIT-yellow)
![Languages](https://img.shields.io/badge/Languages-4-orange)

Extensão simples e eficiente para Google Chrome que permite **copiar todos os links das abas abertas** e **reabri-los em outro perfil ou sessão**.

## 🚀 Funcionalidades

✅ **Copiar links das abas**: Copia instantaneamente todos os URLs das abas abertas na janela atual  
✅ **Reabrir links**: Cola e reabre múltiplos links de uma só vez em novas abas  
✅ **Interface minimalista**: Design limpo e intuitivo  
✅ **Multidioma**: Suporte a 4 idiomas (Português, Inglês, Espanhol, Francês)  
✅ **100% privado**: Não coleta nem compartilha dados pessoais  
✅ **Zero configuração**: Funciona imediatamente após a instalação  

## 🖥️ Como usar

### 1️⃣ Copiar links
1. Clique no ícone da extensão na barra de ferramentas
2. Clique em **"Copiar links das abas"**
3. Todos os URLs das abas abertas serão copiados para a área de transferência

### 2️⃣ Reabrir links
1. No outro perfil/sessão, clique no ícone da extensão
2. Cole os links no campo de texto (Ctrl+V)
3. Clique em **"Reabrir links"**
4. Todas as abas serão abertas automaticamente

## 🌍 Idiomas suportados

| Idioma | Código | Status |
|--------|--------|--------|
| 🇧🇷 Português (Brasil) | `pt_BR` | ✅ Padrão |
| 🇺🇸 English | `en` | ✅ |
| 🇪🇸 Español | `es` | ✅ |
| 🇫🇷 Français | `fr` | ✅ |

> A extensão detecta automaticamente o idioma do seu Chrome!

## 📦 Instalação

### 🏪 Chrome Web Store (Recomendado)
*Em breve disponível na Chrome Web Store*

### 🛠️ Instalação manual (Modo desenvolvedor)
1. Baixe este repositório:
   ```bash
   git clone https://github.com/seu-usuario/chrome-tab-links-manager.git
   ```
   
2. Abra o Chrome e acesse `chrome://extensions/`

3. Ative o **"Modo do desenvolvedor"** (canto superior direito)

4. Clique em **"Carregar sem compactação"**

5. Selecione a pasta do projeto baixado

6. A extensão aparecerá na barra de ferramentas! 🎉

## 🔒 Privacidade e Segurança

Esta extensão foi desenvolvida com **privacidade total**:

- ❌ **Não coleta dados pessoais**
- ❌ **Não envia informações para servidores externos**  
- ❌ **Não rastreia sua navegação**
- ✅ **Funciona 100% localmente no seu navegador**
- ✅ **Código aberto e auditável**

📄 Leia nossa [Política de Privacidade completa](./PRIVACY.md)

## 🏗️ Estrutura do projeto

```
chrome_extension_ready/
├── manifest.json          # Configurações da extensão
├── popup.html            # Interface do usuário
├── popup.js              # Lógica principal
├── icons/                # Ícones da extensão
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── _locales/             # Arquivos de internacionalização
│   ├── pt_BR/messages.json
│   ├── en/messages.json
│   ├── es/messages.json
│   └── fr/messages.json
├── README.md             # Este arquivo
└── PRIVACY.md            # Política de privacidade
```

## 🛠️ Desenvolvimento

### Requisitos
- Google Chrome (versão 88+)
- Editor de código (VS Code recomendado)

### Como contribuir
1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

### Adicionando novos idiomas
1. Crie um diretório em `_locales/` com o código do idioma (ex: `de` para alemão)
2. Copie `_locales/en/messages.json` para o novo diretório
3. Traduza as mensagens mantendo as chaves intactas
4. Teste a extensão alterando o idioma do Chrome

## 📝 Changelog

### v1.0.0 (Setembro 2025)
- 🎉 Lançamento inicial
- ✨ Funcionalidade de copiar/colar links das abas
- 🌍 Suporte a 4 idiomas
- 🎨 Interface minimalista
- 🔒 Zero coleta de dados

## 📄 Licença

Este projeto está licenciado sob a **Licença MIT** - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 🤝 Suporte

Encontrou um bug ou tem uma sugestão? 

- 🐛 [Reportar bug](https://github.com/seu-usuario/chrome-tab-links-manager/issues)
- 💡 [Sugerir funcionalidade](https://github.com/seu-usuario/chrome-tab-links-manager/issues)
- 💬 [Discussões](https://github.com/seu-usuario/chrome-tab-links-manager/discussions)

---

<div align="center">

**Desenvolvido com ❤️ para a comunidade**

⭐ Se esta extensão foi útil para você, considere dar uma estrela no repositório!

</div>
