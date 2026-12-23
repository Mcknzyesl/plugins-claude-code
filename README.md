# Meus plugins e skills do Claude Code

## Em outra sessão do Claude Code
Cole no chat:

> Adicione o repositório https://github.com/Mcknzyesl/plugins-claude-code a esta sessão, clone e rode `bash instalar.sh`.

## Manual
Instalar tudo: `bash instalar.sh`. Depois abra uma nova sessão ou use `/reload-plugins`.

Instalar só um: `claude plugin marketplace add <esta pasta>` e `claude plugin install NOME@meus-plugins`.

## Observações
- Os plugins são de seus respectivos autores e mantêm as próprias licenças.
- `claude-security` não está incluído porque a licença não permite redistribuição.
- Logins de conectores e senhas não vão junto; entre de novo em cada serviço.
- `discord` vai sem `node_modules`; as dependências são baixadas de novo.
- Seis skills da Anthropic ficaram de fora por licença: android-widget-builder, iphone-widget-builder, artifact-emulator, built-in-browser, chrome-browser e computer-use.
