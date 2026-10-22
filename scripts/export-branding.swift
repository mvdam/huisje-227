import AppKit

// Export approved artwork without redrawing it. Run from the repository root.
let root = FileManager.default.currentDirectoryPath
let logo = NSImage(contentsOfFile: root + "/design/branding/selected-logo.png")!
let icon = NSImage(contentsOfFile: root + "/design/branding/mascot-icon-master.png")!
let sand = NSColor(srgbRed: 245/255, green: 241/255, blue: 236/255, alpha: 1)
func export(_ image: NSImage, _ path: String, width: Int, height: Int, background: NSColor? = nil, inset: CGFloat = 0) {
    let bitmap = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: width, pixelsHigh: height, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: width * 4, bitsPerPixel: 32)!
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: bitmap)
    let rect = NSRect(x: 0, y: 0, width: width, height: height)
    if let color = background { color.setFill(); rect.fill() }
    let available = rect.insetBy(dx: CGFloat(width) * inset, dy: CGFloat(height) * inset)
    let scale = min(available.width / image.size.width, available.height / image.size.height)
    let size = NSSize(width: image.size.width * scale, height: image.size.height * scale)
    NSGraphicsContext.current?.imageInterpolation = .high
    image.draw(in: NSRect(x: (CGFloat(width)-size.width)/2, y: (CGFloat(height)-size.height)/2, width: size.width, height: size.height))
    NSGraphicsContext.restoreGraphicsState()
    try! bitmap.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: root + "/" + path))
}
let logoHeight = Int((880 * logo.size.height / logo.size.width).rounded())
export(logo, "public/images/branding/logo.png", width: 880, height: logoHeight)
export(logo, "public/images/branding/social-preview.png", width: 1200, height: 630, background: sand, inset: 0.07)
for size in [16, 32, 48, 64] { export(icon, "public/favicon-\(size).png", width: size, height: size) }
export(icon, "public/favicon.png", width: 64, height: 64)
export(icon, "public/apple-touch-icon.png", width: 180, height: 180)
export(icon, "public/logo192.png", width: 192, height: 192)
export(icon, "public/logo512.png", width: 512, height: 512)
export(icon, "public/logo-maskable-512.png", width: 512, height: 512, background: sand, inset: 0.12)
print("Exported logo, social preview, favicons, Apple touch icon and app icons.")
