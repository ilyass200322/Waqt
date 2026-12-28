#!/usr/bin/env python3
"""Enregistre l'ecran (GNOME Screencast) jusqu'a la creation du fichier /tmp/stop-record."""
import os, sys, time
from gi.repository import Gio, GLib
out = sys.argv[1]
bus = Gio.bus_get_sync(Gio.BusType.SESSION, None)
def call(m, params):
    return bus.call_sync("org.gnome.Shell.Screencast", "/org/gnome/Shell/Screencast",
                         "org.gnome.Shell.Screencast", m, params, None, Gio.DBusCallFlags.NONE, -1, None)
opts = {"framerate": GLib.Variant("u", 15), "draw-cursor": GLib.Variant("b", True)}
r = call("Screencast", GLib.Variant("(sa{sv})", (out, opts)))
print("started", r.unpack(), flush=True)
stop = "/tmp/stop-record"
if os.path.exists(stop): os.remove(stop)
while not os.path.exists(stop): time.sleep(1)
print("stopped", call("StopScreencast", None).unpack(), flush=True)
