// Window Center: con un atajo de teclado (Ctrl+Shift+Espacio por defecto) centra la
// ventana activa en el monitor donde está, sin cambiar su tamaño.
//
// Se centra en el área útil del monitor (sin la barra superior ni el dock).
// Las ventanas maximizadas o a pantalla completa no se tocan. Una ventana
// acoplada a media pantalla se suelta y se centra con el tamaño que tenía.

import Meta from 'gi://Meta';
import Shell from 'gi://Shell';

import {Extension} from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

const ATAJO = 'center-window';

export default class WindowCenter extends Extension {
    enable() {
        this._settings = this.getSettings();
        Main.wm.addKeybinding(ATAJO, this._settings,
            Meta.KeyBindingFlags.NONE, Shell.ActionMode.NORMAL,
            () => this._centrarVentanaActiva());
    }

    disable() {
        Main.wm.removeKeybinding(ATAJO);
        this._settings = null;
    }

    _centrarVentanaActiva() {
        const ventana = global.display.focus_window;
        if (!ventana || ventana.is_fullscreen())
            return;
        if (ventana.get_maximize_flags() === Meta.MaximizeFlags.BOTH)
            return;

        // Se toma el tamaño antes de soltarla: al quitar el acople, GNOME
        // le devolvería el tamaño de antes de acoplarla.
        const {width: ancho, height: alto} = ventana.get_frame_rect();
        const area = ventana.get_work_area_current_monitor();

        if (ventana.get_maximize_flags() !== 0)
            ventana.unmaximize();

        // Si la ventana es más grande que el área útil, queda pegada arriba a
        // la izquierda en lugar de salirse por ahí.
        const x = area.x + Math.max(0, Math.round((area.width - ancho) / 2));
        const y = area.y + Math.max(0, Math.round((area.height - alto) / 2));
        ventana.move_resize_frame(true, x, y, ancho, alto);
    }
}
