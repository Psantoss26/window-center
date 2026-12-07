# Window Center

A GNOME Shell extension that does one thing: press **Ctrl+Shift+Space** and the focused window is centered on the monitor it's on, keeping its current size.

Built for **Wayland** (GNOME 49–51).

## Install

```bash
./install.sh
```

Then **log out and back in**: on Wayland, GNOME only loads new extensions at login.

## Behavior

- Centers within the monitor's usable area (excluding the top bar and dock).
- The window stays on its own monitor and keeps its width and height.
- Maximized and fullscreen windows are left alone.
- A window snapped to half the screen is unsnapped and centered at its snapped size.
- If the window is bigger than the usable area, it's pinned to the top-left corner instead of spilling off-screen.

## Change the shortcut

```bash
gsettings --schemadir ~/.local/share/gnome-shell/extensions/window-center@psantoss26/schemas \
  set org.gnome.shell.extensions.window-center center-window "['<Super>c']"
```

The change applies immediately.

## Development

After editing `extension.js`, run `./install.sh` and log in again. To see errors:

```bash
journalctl --user -f -o cat /usr/bin/gnome-shell
```

## License

[MIT](LICENSE)
