// swift-tools-version: 6.2
import PackageDescription

let package = Package(
    name: "GoGurtKit",
    platforms: [.iOS(.v26), .macOS(.v15)],
    products: [.library(name: "GoGurtKit", targets: ["GoGurtKit"])],
    dependencies: [
        // libsodium 1.0.22 with ristretto255, prebuilt as an xcframework
        .package(url: "https://github.com/jedisct1/swift-sodium.git", exact: "0.11.0"),
    ],
    targets: [
        .target(name: "GoGurtKit", dependencies: [.product(name: "Clibsodium", package: "swift-sodium")]),
        .testTarget(name: "GoGurtKitTests", dependencies: ["GoGurtKit"]),
    ]
)
