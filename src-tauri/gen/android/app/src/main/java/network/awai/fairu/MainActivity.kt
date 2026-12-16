package network.awai.fairu

import android.content.Intent
import android.content.res.Configuration
import android.os.Bundle
import android.view.View
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import kotlin.math.max
import network.awai.shell.AwaiShellPlugin

// Android 15 draws apps edge to edge (targetSdk 35+) and the WebView reports no
// safe-area inset, so pad the content by the system bars, cutout and keyboard,
// and colour the bars to match the page (AWAI-3440, AWAI-3393; same form as yotei).
class MainActivity : TauriActivity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    val content = findViewById<View>(android.R.id.content)
    ViewCompat.setOnApplyWindowInsetsListener(content) { view, insets ->
      val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout())
      val ime = insets.getInsets(WindowInsetsCompat.Type.ime())
      view.setPadding(bars.left, bars.top, bars.right, max(bars.bottom, ime.bottom))
      insets
    }
    applySystemBarAppearance(resources.configuration)
    ViewCompat.requestApplyInsets(content)
  }

  // Another Awai app asked to show one of this app's objects while it was running:
  // restart the page so it opens that object (read back through pendingOpen).
  override fun onNewIntent(intent: Intent) {
    super.onNewIntent(intent)
    if (AwaiShellPlugin.refOf(intent) != null) {
      setIntent(intent)
      recreate()
    }
  }

  override fun onConfigurationChanged(newConfig: Configuration) {
    super.onConfigurationChanged(newConfig)
    applySystemBarAppearance(newConfig)
  }

  private fun applySystemBarAppearance(config: Configuration) {
    val light = (config.uiMode and Configuration.UI_MODE_NIGHT_MASK) != Configuration.UI_MODE_NIGHT_YES
    window.decorView.setBackgroundColor(if (light) 0xFFFFFFFF.toInt() else 0xFF14110F.toInt())
    if (android.os.Build.VERSION.SDK_INT >= 29) window.isNavigationBarContrastEnforced = false
    WindowInsetsControllerCompat(window, findViewById(android.R.id.content)).apply {
      isAppearanceLightStatusBars = light
      isAppearanceLightNavigationBars = light
    }
  }
}
