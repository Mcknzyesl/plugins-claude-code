#!/usr/bin/env bash
# Instala todos os plugins e skills desta pasta no Claude Code.  Uso: bash instalar.sh
cd "$(dirname "$0")" || exit 1
command -v claude >/dev/null || { echo "Comando 'claude' nao encontrado."; exit 1; }
claude plugin marketplace add "$PWD" || exit 1
ok=0; falha=()
for d in plugins/*/; do n=$(basename "$d")
  if claude plugin install "$n@meus-plugins" >/dev/null 2>&1; then ok=$((ok+1)); else falha+=("$n"); fi
done
echo "Instalados: $ok"; [ ${#falha[@]} -eq 0 ] || echo "Falharam: ${falha[*]}"
echo "Abra uma nova sessao (ou use /reload-plugins) para carregar."
