package com.polemarxos.gyros;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import org.json.JSONArray;

/** The notifications of the phone. The game hands over a short plan [[time, title, text, 1 = show it even while the game is open, what a tap opens], …] every minute and when it closes; each one waits as an alarm of the phone, so the game does not have to run. */
public class Notes extends BroadcastReceiver {
    static final int MAX = 6;

    static void channel(Context c) {
        NotificationChannel ch = new NotificationChannel("family", c.getString(R.string.channel), NotificationManager.IMPORTANCE_DEFAULT);
        c.getSystemService(NotificationManager.class).createNotificationChannel(ch);
    }

    static PendingIntent alarm(Context c, int i, String title, String text, boolean always, String go) {
        return PendingIntent.getBroadcast(c, i, new Intent(c, Notes.class).setAction("note" + i).putExtra("i", i).putExtra("title", title).putExtra("text", text).putExtra("always", always).putExtra("go", go),
                PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static synchronized void plan(Context c, String json) {
        c.getSharedPreferences("notes", 0).edit().putString("plan", json).apply();
        set(c, json);
    }

    private static void set(Context c, String json) {
        AlarmManager am = c.getSystemService(AlarmManager.class);
        for (int i = 0; i < MAX; i++) am.cancel(alarm(c, i, "", "", false, ""));
        boolean exact = Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms();     // on newer phones true once the battery limits are off
        try {
            JSONArray a = new JSONArray(json);
            for (int i = 0; i < Math.min(MAX, a.length()); i++) {
                JSONArray n = a.getJSONArray(i);
                if (n.getLong(0) <= System.currentTimeMillis()) continue;
                PendingIntent p = alarm(c, i, n.getString(1), n.getString(2), n.optInt(3) == 1, n.optString(4));
                if (exact) try { am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, n.getLong(0), p); continue; } catch (SecurityException ignored) { }
                am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, n.getLong(0), p);
            }
        } catch (Exception ignored) { }
    }

    static void clear(Context c) { c.getSystemService(NotificationManager.class).cancelAll(); }

    @Override public void onReceive(Context c, Intent in) {
        String act = in.getAction() == null ? "" : in.getAction();
        if (!act.startsWith("note")) { set(c, c.getSharedPreferences("notes", 0).getString("plan", "[]")); return; }   // the phone restarted, or the app was updated
        if (MainActivity.front && !in.getBooleanExtra("always", false)) return;      // the player is already here
        channel(c);
        PendingIntent open = PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK).putExtra("go", in.getStringExtra("go")), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        String text = in.getStringExtra("text");
        c.getSystemService(NotificationManager.class).notify(1, new Notification.Builder(c, "family").setSmallIcon(R.drawable.note).setColor(0xffe8443a)
                .setContentTitle(in.getStringExtra("title")).setContentText(text).setStyle(new Notification.BigTextStyle().bigText(text)).setContentIntent(open).setAutoCancel(true).build());
    }
}
