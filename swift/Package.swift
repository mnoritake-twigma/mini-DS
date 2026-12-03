// swift-tools-version: 5.9
import PackageDescription
let package = Package(name: "MiniDS", platforms: [.iOS(.v16), .macOS(.v13)], products: [.library(name: "MiniDS", targets: ["MiniDS"])], targets: [.target(name: "MiniDS")])
