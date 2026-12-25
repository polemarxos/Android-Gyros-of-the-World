package com.polemarxos.gyros;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;

/** Lets the app that the player picked read the one picture that is being shared, and nothing else. */
public class Pics extends ContentProvider {
    static File dir(Context c) { return new File(c.getCacheDir(), "pics"); }
    static String safe(String n) { n = n == null ? "" : n.replaceAll("[^A-Za-z0-9._-]", ""); return n.matches("[A-Za-z0-9][A-Za-z0-9_-]*\\.png") ? n : "gyros.png"; }

    static Uri keep(Context c, byte[] png, String name) throws IOException {
        File d = dir(c);
        d.mkdirs();
        File[] old = d.listFiles();
        if (old != null) for (File f : old) if (System.currentTimeMillis() - f.lastModified() > 86400000L) f.delete();
        name = safe(name);
        try (FileOutputStream o = new FileOutputStream(new File(d, name))) { o.write(png); }
        return Uri.parse("content://com.polemarxos.gyros.pics/" + name);
    }

    private File file(Uri u) throws FileNotFoundException {
        File f = new File(dir(getContext()), safe(u.getLastPathSegment()));
        if (!f.isFile()) throw new FileNotFoundException();
        return f;
    }

    @Override public boolean onCreate() { return true; }
    @Override public String getType(Uri u) { return "image/png"; }
    @Override public ParcelFileDescriptor openFile(Uri u, String mode) throws FileNotFoundException {
        if (!"r".equals(mode)) throw new FileNotFoundException();
        return ParcelFileDescriptor.open(file(u), ParcelFileDescriptor.MODE_READ_ONLY);
    }
    @Override public Cursor query(Uri u, String[] cols, String s, String[] a, String o) {
        if (cols == null) cols = new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE};
        MatrixCursor c = new MatrixCursor(cols, 1);
        try {
            File f = file(u);
            Object[] r = new Object[cols.length];
            for (int i = 0; i < cols.length; i++) r[i] = OpenableColumns.DISPLAY_NAME.equals(cols[i]) ? f.getName() : OpenableColumns.SIZE.equals(cols[i]) ? (Object) f.length() : null;
            c.addRow(r);
        } catch (FileNotFoundException e) { /* an empty answer */ }
        return c;
    }
    @Override public Uri insert(Uri u, ContentValues v) { return null; }
    @Override public int delete(Uri u, String s, String[] a) { return 0; }
    @Override public int update(Uri u, ContentValues v, String s, String[] a) { return 0; }
}
