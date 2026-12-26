// Photographie chaque emplacement de photo dans la vraie page, avec un cadre orange autour.
// Usage : swift captures.swift <adresse du site> <dossier de sortie> <page> [<page> …]
// Écrit <dossier>/<n>.jpg et la liste emplacements.json.
import AppKit
import WebKit

let args = CommandLine.arguments
let base = args[1], sortie = args[2], pages = Array(args[3...])

let script = """
const pause = ms => new Promise(r => setTimeout(r, ms));
if (!document.getElementById('cap')) {
  const s = document.createElement('style'); s.id = 'cap';
  s.textContent = `*{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  [data-reveal],[data-reveal] *{opacity:1!important;transform:none!important}
  .cap-ici{outline:10px solid #e99524!important;outline-offset:-10px;z-index:5}
  .cap-ici::after{content:'';position:absolute;inset:0;box-shadow:inset 0 0 0 10px #e99524;z-index:9}`;
  document.head.append(s);
}
document.querySelectorAll('.cap-ici').forEach(e => e.classList.remove('cap-ici'));
const slides = [...document.querySelectorAll('[data-slide]')];
const figs = [...document.querySelectorAll('figure.photo')];
if (i >= figs.length) return null;
const f = figs[i], slide = f.closest('[data-slide]');
if (slide) slides.forEach(s => { s.hidden = s !== slide; s.classList.toggle('is-active', s === slide); });
f.classList.add('cap-ici');
f.scrollIntoView({ block: 'center', inline: 'center' });
const im = f.querySelector('img');
if (im) { im.loading = 'eager'; try { await Promise.race([im.decode(), pause(8000)]); } catch {} }
await pause(250);
const r = f.getBoundingClientRect();
return JSON.stringify({ page: location.pathname, chemin: f.querySelector('small').textContent.trim(),
  alt: im ? im.alt : '', ratio: r.width / r.height, temoignage: slide ? slides.indexOf(slide) : -1,
  visible: r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth });
"""

@MainActor final class Appareil: NSObject, WKNavigationDelegate {
  let vue = WKWebView(frame: NSRect(x: 0, y: 0, width: 1280, height: 860))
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

  func tout() async throws {
    var liste: [[String: Any]] = []
    for p in pages {
      await withCheckedContinuation { c in suite = c; vue.load(URLRequest(url: URL(string: base + p)!)) }
      var i = 0
      while true {
        let r = try await vue.callAsyncJavaScript(script, arguments: ["i": i], contentWorld: .page)
        guard let t = r as? String,
              var d = try JSONSerialization.jsonObject(with: Data(t.utf8)) as? [String: Any] else { break }
        let c = WKSnapshotConfiguration(); c.snapshotWidth = 640
        let image = try await vue.takeSnapshot(configuration: c)
        let rep = NSBitmapImageRep(data: image.tiffRepresentation!)!
        let nom = "\(liste.count).jpg"
        try rep.representation(using: .jpeg, properties: [.compressionFactor: 0.8])!
          .write(to: URL(fileURLWithPath: sortie + "/" + nom))
        d["capture"] = nom
        liste.append(d); i += 1
      }
    }
    try JSONSerialization.data(withJSONObject: liste, options: [.prettyPrinted])
      .write(to: URL(fileURLWithPath: sortie + "/emplacements.json"))
    print("\(liste.count) emplacements")
    exit(0)
  }
}

let app = NSApplication.shared
app.setActivationPolicy(.prohibited)
let appareil = MainActor.assumeIsolated { Appareil() }
Task { @MainActor in do { try await appareil.tout() } catch { print("ECHEC \(error)"); exit(1) } }
app.run()
