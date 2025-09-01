# 🛠️ Guia de Desenvolvimento

Este documento contém informações técnicas para desenvolvedores que querem contribuir ou entender melhor o código da extensão.

## 📋 Pré-requisitos

- Google Chrome 88+
- Editor de código (VS Code recomendado)
- Conhecimento básico de JavaScript, HTML e CSS
- Familiaridade com Chrome Extensions API

## 🏗️ Arquitetura da Extensão

### Manifest V3
A extensão utiliza o **Manifest V3**, a versão mais recente e segura para extensões Chrome:

```json
{
  "manifest_version": 3,
  "default_locale": "pt_BR",
  "permissions": ["tabs", "clipboardWrite"],
  "action": {
    "default_popup": "popup.html"
  }
}
```

### Componentes Principais

#### 1. **popup.html** - Interface do Usuário
- Interface minimalista com 2 botões e 1 textarea
- Estilização inline para simplicidade
- IDs específicos para internacionalização

#### 2. **popup.js** - Lógica Principal
```javascript
// Principais funcionalidades:
- chrome.tabs.query()        // Listar abas abertas
- navigator.clipboard.writeText()  // Copiar para clipboard
- chrome.tabs.create()       // Criar novas abas
- chrome.i18n.getMessage()   // Carregar mensagens traduzidas
```

#### 3. **Sistema de Internacionalização**
- Estrutura `_locales/[idioma]/messages.json`
- Carregamento automático baseado no idioma do Chrome
- Fallback para idioma padrão (pt_BR)

## 🔧 Setup do Ambiente de Desenvolvimento

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/chrome-tab-links-manager.git
cd chrome-tab-links-manager
```

### 2. Carregue no Chrome
1. Abra `chrome://extensions/`
2. Ative "Modo do desenvolvedor"
3. Clique "Carregar sem compactação"
4. Selecione a pasta do projeto

### 3. Desenvolvimento com Hot Reload
Para agilizar o desenvolvimento:
1. Faça suas alterações no código
2. Vá em `chrome://extensions/`
3. Clique no ícone de reload da extensão
4. Teste as mudanças

## 🧪 Como Testar

### Teste Básico
1. Abra algumas abas no Chrome
2. Clique na extensão
3. Teste "Copiar links das abas"
4. Cole em outro perfil/janela
5. Teste "Reabrir links"

### Teste de Internacionalização
```bash
# Linux
LANGUAGE=en google-chrome

# Windows (atalho)
chrome.exe --lang=es --user-data-dir=c:\chrome-profile-es

# macOS
# Altere idioma em Preferências do Sistema
```

### Teste de Permissões
- Verifique se apenas as permissões necessárias são solicitadas
- Confirme que não há requisições de rede desnecessárias
- Teste em modo incógnito

## 🌍 Adicionando Novos Idiomas

### 1. Criar estrutura
```bash
mkdir _locales/de  # Exemplo: alemão
```

### 2. Copiar arquivo base
```bash
cp _locales/en/messages.json _locales/de/messages.json
```

### 3. Traduzir mensagens
```json
{
  "extName": {
    "message": "Tab-Links verwalten",  // Tradução
    "description": "Erweiterungsname"  // Tradução
  }
  // ... outras mensagens
}
```

### 4. Testar
- Altere idioma do Chrome para alemão
- Recarregue a extensão
- Verifique se as traduções aparecem

## 🔍 Debugging

### Console de Desenvolvimento
```javascript
// No popup.js, adicione logs:
console.log('Tabs encontradas:', tabs);
console.log('URLs copiados:', urls);
```

### Ferramentas do Chrome
1. Clique com botão direito na extensão → "Inspecionar"
2. Use a aba Console para ver logs
3. Aba Network para monitorar requisições
4. Aba Application → Storage para ver dados armazenados

### Problemas Comuns

#### Permissões insuficientes
```json
// Adicione no manifest.json se necessário:
"permissions": ["tabs", "clipboardWrite", "activeTab"]
```

#### Clipboard não funciona
- Verifique se está em HTTPS ou localhost
- Confirme permissão `clipboardWrite` no manifest
- Teste com `navigator.clipboard.writeText()`

#### Internacionalização não carrega
- Verifique se `default_locale` está definido no manifest
- Confirme se arquivo `messages.json` está válido
- Teste com `chrome.i18n.getMessage('messageName')`

## 📦 Build e Distribuição

### 1. Preparar para distribuição
```bash
# Remover arquivos de desenvolvimento
rm -rf .git/
rm -rf node_modules/
rm README-DEV.md
```

### 2. Criar ZIP para Chrome Web Store
```bash
zip -r extension.zip . -x "*.git*" "*.DS_Store*" "README-DEV.md"
```

### 3. Validar antes do upload
- Teste a extensão do arquivo ZIP
- Verifique todas as funcionalidades
- Confirme todas as traduções
- Teste em diferentes idiomas

## 🔒 Boas Práticas de Segurança

### Permissões Mínimas
- Use apenas permissões necessárias
- Evite `<all_urls>` ou `http://*/*`
- Prefira `activeTab` quando possível

### Validação de Entrada
```javascript
// Sempre validar URLs antes de abrir
if (url.startsWith("http://") || url.startsWith("https://")) {
  chrome.tabs.create({ url: url });
}
```

### Content Security Policy
```json
// Já implementado no Manifest V3:
"content_security_policy": {
  "extension_pages": "script-src 'self'; object-src 'self'"
}
```

## 🤝 Contribuindo

### 1. Fork e Branch
```bash
git checkout -b feature/nova-funcionalidade
```

### 2. Padrões de Code
- Use `camelCase` para variáveis JavaScript
- Indentação: 2 espaços
- Comentários em português para facilitar manutenção
- Nomes de commit em português

### 3. Pull Request
- Descreva a funcionalidade adicionada
- Inclua screenshots se relevante
- Teste em pelo menos 2 idiomas
- Atualize documentação se necessário

## 📚 Recursos Úteis

### Documentação Oficial
- [Chrome Extensions API](https://developer.chrome.com/docs/extensions/)
- [Manifest V3](https://developer.chrome.com/docs/extensions/mv3/intro/)
- [Internationalization](https://developer.chrome.com/docs/extensions/reference/i18n/)

### Ferramentas
- [Extension Source Viewer](https://chrome.google.com/webstore/detail/extension-source-viewer/jifpbeccnghkjeaalbbjmodiffmgedin)
- [Chrome Extension CLI](https://github.com/dutiyesh/chrome-extension-cli)
- [Web Store Upload CLI](https://github.com/DrewML/chrome-webstore-upload-cli)

---

<div align="center">

**Happy Coding! 🚀**

*Dúvidas? Abra uma issue no GitHub!*

</div>
