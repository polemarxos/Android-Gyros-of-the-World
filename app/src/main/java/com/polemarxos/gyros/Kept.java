package com.polemarxos.gyros;

import android.content.Context;
import android.util.Log;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.JSONArray;

/** A second copy of the progress, in files of the app itself. The page's own storage belongs to the WebView and can be lost.
    Three copies of each: the last one, one from at least half an hour before it, and one from at least a day before that. */
class Kept {
    private static final ExecutorService LINE = Executors.newSingleThreadExecutor();
    private static final long[] AGE = {30 * 60000L, 24 * 3600000L};

    static boolean ok(String k) { return "save".equals(k) || "cloud".equals(k) || "undo".equals(k); }
    private static File file(Context c, String k, int i) { return new File(new File(c.getFilesDir(), "kept"), k + i + ".json"); }

    static void put(Context c, String k, String s) {
        if (!ok(k) || s == null || s.isEmpty() || s.length() > 4000000) return;
        LINE.execute(() -> { try { write(c, k, s); } catch (Exception e) { Log.w("gyros", "kept", e); } });
    }

    private static synchronized void write(Context c, String k, String s) throws IOException {
        File now = file(c, k, 0);
        now.getParentFile().mkdirs();
        for (int i = AGE.length - 1; i >= 0; i--) {             // an older copy moves on only when the one after it is old enough
            File from = file(c, k, i), to = file(c, k, i + 1);
            if (from.exists() && (!to.exists() || Math.abs(from.lastModified() - to.lastModified()) >= AGE[i])) {
                File t = new File(to.getPath() + ".tmp");
                Files.copy(from.toPath(), t.toPath(), StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.COPY_ATTRIBUTES);
                Files.move(t.toPath(), to.toPath(), StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
            }
        }
        File t = new File(now.getPath() + ".tmp");              // written beside it and then swapped, so a sudden stop never leaves half a file
        try (FileOutputStream o = new FileOutputStream(t)) { o.write(s.getBytes(StandardCharsets.UTF_8)); o.getFD().sync(); }
        Files.move(t.toPath(), now.toPath(), StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
    }

    /** The copies as a JSON list of texts, newest first. */
    static synchronized String all(Context c, String k) {
        JSONArray l = new JSONArray();
        if (ok(k)) for (int i = 0; i <= AGE.length; i++) {
            File f = file(c, k, i);
            if (f.exists()) try { l.put(new String(Files.readAllBytes(f.toPath()), StandardCharsets.UTF_8)); } catch (Exception e) { Log.w("gyros", "kept", e); }
        }
        return l.toString();
    }

    /* ---- once: the files of the page's storage as an older version left them; rescue.js looks in them for lost progress ---- */
    private static File room(Context c) { return new File(new File(c.getFilesDir(), "kept"), "ls"); }
    private static File mark(Context c) { return new File(new File(c.getFilesDir(), "kept"), "ls.done"); }

    static void snap(Context c) {
        try {
            if (mark(c).exists() || room(c).exists()) return;
            File tmp = new File(room(c).getPath() + ".tmp");
            clear(tmp);
            tmp.mkdirs();
            long[] left = {40L << 20};
            walk(c.getDir("webview", Context.MODE_PRIVATE), tmp, left, 0);
            String[] l = tmp.list();
            if (l == null || l.length == 0 || !tmp.renameTo(room(c))) { clear(tmp); mark(c).createNewFile(); }
        } catch (Exception e) { Log.w("gyros", "snap", e); }
    }
    private static void walk(File d, File to, long[] left, int deep) throws IOException {
        File[] l = d.listFiles();
        if (l == null || deep > 5) return;
        for (File f : l) {
            if (f.isDirectory()) walk(f, to, left, deep + 1);
            else if ("leveldb".equals(d.getName()) && d.getParentFile() != null && "Local Storage".equals(d.getParentFile().getName())
                    && f.getName().matches("\\d+\\.(log|ldb|sst)") && f.length() <= left[0]) {
                left[0] -= f.length();
                Files.copy(f.toPath(), new File(to, deep + "_" + f.getName()).toPath(), StandardCopyOption.REPLACE_EXISTING);
            }
        }
    }
    private static void clear(File d) { File[] l = d.listFiles(); if (l != null) for (File f : l) f.delete(); d.delete(); }

    static String lost(Context c) {
        JSONArray l = new JSONArray();
        File[] fs = room(c).listFiles();
        if (fs != null) for (File f : fs) try {
            l.put(new JSONArray().put(f.getName()).put(android.util.Base64.encodeToString(Files.readAllBytes(f.toPath()), android.util.Base64.NO_WRAP)));
        } catch (Exception | OutOfMemoryError e) { Log.w("gyros", "lost", e); }
        return l.toString();
    }
    static void lostDone(Context c) { try { mark(c).createNewFile(); clear(room(c)); } catch (Exception e) { Log.w("gyros", "lost", e); } }
}
