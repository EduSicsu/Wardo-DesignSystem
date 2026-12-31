// swift-tools-version: 6.0
// Root manifest so apps can add Wardo with Swift Package Manager from this repository's
// git tags (File > Add Package Dependencies, then the repository URL). The sources live in
// native/apple, which keeps its own Package.swift for local development and CI.
import PackageDescription

let package = Package(
    name: "WardoDesignSystem",
    platforms: [.iOS("26.0"), .visionOS("26.0"), .macOS("26.0")],
    products: [.library(name: "WardoDesignSystem", targets: ["WardoDesignSystem"])],
    targets: [
        .target(name: "WardoDesignSystem",
                path: "native/apple/Sources/WardoDesignSystem",
                resources: [.process("Resources")]),
    ]
)
