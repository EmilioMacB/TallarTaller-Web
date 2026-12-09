// Genera imágenes temporales para el mock: fotos (degradado + etiqueta) y planos (líneas sobre blanco).
// Uso (solo macOS, sin dependencias): swift scripts/make-placeholders.swift web/src/assets/mock
import AppKit

let out = CommandLine.arguments[1]

func save(_ rep: NSBitmapImageRep, _ name: String) {
  let data = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.78])!
  try! data.write(to: URL(fileURLWithPath: "\(out)/\(name).jpg"))
  print(name, rep.pixelsWide, "x", rep.pixelsHigh)
}

func canvas(_ w: Int, _ h: Int, _ draw: (CGContext) -> Void) -> NSBitmapImageRep {
  let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8,
    samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
  NSGraphicsContext.saveGraphicsState()
  let ctx = NSGraphicsContext(bitmapImageRep: rep)!
  NSGraphicsContext.current = ctx
  draw(ctx.cgContext)
  NSGraphicsContext.restoreGraphicsState()
  return rep
}

func label(_ text: String, _ w: Int, _ h: Int, color: NSColor) {
  let size = CGFloat(min(w, h)) / 22
  let attrs: [NSAttributedString.Key: Any] = [.font: NSFont.systemFont(ofSize: size), .foregroundColor: color]
  let s = NSAttributedString(string: text, attributes: attrs)
  let b = s.size()
  s.draw(at: NSPoint(x: (CGFloat(w) - b.width) / 2, y: (CGFloat(h) - b.height) / 2))
}

func photo(_ name: String, _ w: Int, _ h: Int, hue: CGFloat, text: String) {
  let rep = canvas(w, h) { c in
    let top = NSColor(hue: hue, saturation: 0.18, brightness: 0.82, alpha: 1).cgColor
    let bottom = NSColor(hue: hue, saturation: 0.30, brightness: 0.42, alpha: 1).cgColor
    let g = CGGradient(colorsSpace: CGColorSpaceCreateDeviceRGB(), colors: [bottom, top] as CFArray, locations: [0, 1])!
    c.drawLinearGradient(g, start: .zero, end: CGPoint(x: 0, y: h), options: [])
    // Un "horizonte" para que se note la orientación al recortar.
    c.setFillColor(NSColor(white: 0, alpha: 0.12).cgColor)
    c.fill(CGRect(x: 0, y: 0, width: w, height: h / 3))
    label("\(text) · \(w)×\(h)", w, h, color: NSColor(white: 1, alpha: 0.9))
  }
  save(rep, name)
}

func drawing(_ name: String, rooms: [(CGFloat, CGFloat, CGFloat, CGFloat)], text: String) {
  let w = 3000, h = 2000
  let rep = canvas(w, h) { c in
    c.setFillColor(.white)
    c.fill(CGRect(x: 0, y: 0, width: w, height: h))
    c.setStrokeColor(.black)
    c.setLineWidth(10)
    for (x, y, rw, rh) in rooms {
      c.stroke(CGRect(x: x * CGFloat(w), y: y * CGFloat(h), width: rw * CGFloat(w), height: rh * CGFloat(h)))
    }
    label(text, w, h / 6, color: .gray)
  }
  save(rep, name)
}

// Metiche Lab: 4 horizontales y 2 verticales.
let metiche: [(Int, Int)] = [(2400, 1600), (1600, 2400), (2400, 1600), (2400, 1600), (1600, 2400), (2400, 1600)]
for (i, (w, h)) in metiche.enumerated() {
  let n = String(format: "%02d", i + 1)
  photo("metiche-lab-fotografia-\(n)", w, h, hue: 0.08 + CGFloat(i) * 0.015, text: "018 Metiche Lab · \(n)")
}

// Portada del resto de proyectos (una foto cada uno; tono distinto para distinguirlas en el Índice).
let others = ["atelier-metiche", "estudio-gl", "tallar-taller", "proesa", "ma-189", "sole-70",
              "barra-metiche", "casa-huerta", "m-dieguez", "el-viejo", "a-ortega"]
for (i, slug) in others.enumerated() {
  photo("\(slug)-fotografia-01", 2400, 1600, hue: CGFloat(i) / CGFloat(others.count), text: slug)
}

// Planos: fondo blanco, como piden los criterios de exportación.
drawing("metiche-lab-planta-baja",
        rooms: [(0.15, 0.2, 0.7, 0.6), (0.15, 0.2, 0.3, 0.35), (0.45, 0.2, 0.2, 0.25), (0.5, 0.55, 0.35, 0.25)],
        text: "Metiche Lab · planta baja")
drawing("metiche-lab-planta-azotea",
        rooms: [(0.15, 0.2, 0.7, 0.6), (0.6, 0.25, 0.2, 0.2)],
        text: "Metiche Lab · planta de azotea")
