#!/usr/bin/env bash
# Copia la extensión a la carpeta de extensiones del usuario, compila su esquema
# (el del atajo de teclado) y la marca como activa.
set -euo pipefail

UUID="window-center@psantoss26"
ORIGEN="$(cd "$(dirname "$0")" && pwd)/$UUID"
DESTINO="$HOME/.local/share/gnome-shell/extensions/$UUID"

mkdir -p "$DESTINO/schemas"
cp "$ORIGEN/metadata.json" "$ORIGEN/extension.js" "$DESTINO/"
cp "$ORIGEN"/schemas/*.gschema.xml "$DESTINO/schemas/"
glib-compile-schemas "$DESTINO/schemas"

if ! gnome-extensions enable "$UUID" 2>/dev/null; then
    actuales="$(gsettings get org.gnome.shell enabled-extensions)"
    if [[ "$actuales" != *"$UUID"* ]]; then
        nuevas="$(python3 -c "import ast,sys;l=ast.literal_eval(sys.argv[1].replace('@as ',''));l.append(sys.argv[2]);print(l)" "$actuales" "$UUID")"
        gsettings set org.gnome.shell enabled-extensions "$nuevas"
    fi
    echo "Instalada. Cierra sesión y vuelve a entrar para cargarla."
else
    echo "Instalada y activada. Si ya estaba cargada, cierra sesión y vuelve a entrar para ver los cambios."
fi
