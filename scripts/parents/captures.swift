// Photographie chaque section du site construit, avec un numéro sur chaque photo, et lit ses textes.
// Usage : captures <sections.js> <adresse du site> <dossier de sortie> <page> [<page> …]
// Écrit <dossier>/<n>.jpg et sections.json.
import AppKit
import WebKit

let args = CommandLine.arguments
let outils = try! String(contentsOfFile: args[1], encoding: .utf8)
let base = args[2], sortie = args[3], pages = Array(args[4...])
let largeur = 1280.0, hauteurMax = 2300.0

// i < 0 : prépare la page et donne la liste. Sinon : amène la section i en haut de la vue et donne sa hauteur.
let script = outils + """
;
const pause = ms => new Promise(r => setTimeout(r, ms));
const l = PLV_SECTIONS.toutes();
if (i < 0) {
  const s = document.createElement('style');
  s.textContent = `*{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  body>header,.site-header{display:none!important}
  [data-reveal],[data-reveal] *{opacity:1!important;transform:none!important}
  .plv-n{position:fixed;z-index:9999;min-width:52px;height:52px;padding:0 12px;border-radius:26px;background:#e99524;color:#1d2a20;font:700 28px/52px Arial,sans-serif;text-align:center;border:4px solid #fff}`;
  document.head.append(s);
  document.querySelectorAll('img').forEach(im => { im.loading = 'eager'; });
  await Promise.race([Promise.allSettled([...document.images].map(im => im.decode())), pause(15000)]);
  await pause(300);
  return JSON.stringify(l.map(s => {
    const photos = PLV_SECTIONS.photos(s);
    const textes = PLV_SECTIONS.textes(s);
    return { textes, photos: photos.map(({ e, ...p }) => p) };
  }));
}
l[i].scrollIntoView({ block: 'start' });
window.dispatchEvent(new Event('scroll'));
await Promise.race([Promise.allSettled([...l[i].querySelectorAll('img')].map(im => im.decode())), pause(5000)]);
await pause(250);
l[i].scrollIntoView({ block: 'start' });
// Les numéros sont posés par-dessus la page : dans la page, ils déplaçaient certaines photos.
document.querySelectorAll('.plv-n').forEach(n => n.remove());
const vues = PLV_SECTIONS.photos(l[i]).filter(p => p.ratio);
if (vues.length > 1) vues.forEach((p, k) => {
  const c = p.e.getBoundingClientRect(); if (c.left > innerWidth - 80) return;
  const n = document.createElement('b'); n.className = 'plv-n'; n.textContent = k + 1;
  n.style.left = Math.max(0, c.left) + 14 + 'px'; n.style.top = Math.max(0, c.top) + 14 + 'px';
  document.body.append(n);
});
const r = l[i].getBoundingClientRect();
return JSON.stringify([r.top, r.height]);
"""

@MainActor final class Appareil: NSObject, WKNavigationDelegate {
  let vue = WKWebView(frame: NSRect(x: 0, y: 0, width: largeur, height: 860))
  let fenetre: NSWindow
  var suite: CheckedContinuation<Void, Never>?
  override init() {
    fenetre = NSWindow(contentRect: vue.frame, styleMask: [.borderless], backing: .buffered, defer: false)
    super.init()
    fenetre.contentView = vue
    vue.navigationDelegate = self
  }
  func webView(_ w: WKWebView, didFinish n: WKNavigation!) { suite?.resume(); suite = nil }
  func webView(_ w: WKWebView, didFailProvisionalNavigation n: WKNavigation!, withError e: Error) { print("ECHEC \(e)"); exit(1) }

  func appel(_ i: Int) async throws -> Any {
    let t = try await vue.callAsyncJavaScript(script, arguments: ["i": i], contentWorld: .page) as! String
    return try JSONSerialization.jsonObject(with: Data(t.utf8))
  }

  func tout() async throws {
    var liste: [[String: Any]] = []
    for p in pages {
      fenetre.setContentSize(NSSize(width: largeur, height: 860))
      await withCheckedContinuation { c in suite = c; vue.load(URLRequest(url: URL(string: base + p)!)) }
      let sections = try await appel(-1) as! [[String: Any]]
      for (i, var s) in sections.enumerated() {
        fenetre.setContentSize(NSSize(width: largeur, height: 860))
        var m = try await appel(i) as! [Double]
        fenetre.setContentSize(NSSize(width: largeur, height: min(hauteurMax, max(200, m[1])) + 40))
        m = try await appel(i) as! [Double]
        let c = WKSnapshotConfiguration()
        c.rect = CGRect(x: 0, y: max(0, m[0]), width: largeur, height: min(hauteurMax, m[1]))
        c.snapshotWidth = 1000
        let image = try await vue.takeSnapshot(configuration: c)
        let rep = NSBitmapImageRep(data: image.tiffRepresentation!)!
        let nom = "\(liste.count).jpg"
        try rep.representation(using: .jpeg, properties: [.compressionFactor: 0.9])!
          .write(to: URL(fileURLWithPath: sortie + "/" + nom))
        s["page"] = p; s["capture"] = nom
        liste.append(s)
      }
    }
    try JSONSerialization.data(withJSONObject: liste).write(to: URL(fileURLWithPath: sortie + "/sections.json"))
    print("\(liste.count) sections")
    exit(0)
  }
}

let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let appareil = MainActor.assumeIsolated { Appareil() }
Task { @MainActor in do { try await appareil.tout() } catch { print("ECHEC \(error)"); exit(1) } }
app.run()
