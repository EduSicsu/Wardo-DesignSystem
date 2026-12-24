plugins {
    id("com.android.library") version "9.5.0"
    id("org.jetbrains.kotlin.plugin.compose") version "2.4.10"
    `maven-publish`
}

group = "com.wardo"
// The release workflow passes -PwardoVersion from the git tag, so every platform ships
// the same version number. Local builds fall back to the current version.
version = providers.gradleProperty("wardoVersion").getOrElse("0.1.0")

android {
    namespace = "com.wardo.designsystem"
    compileSdk { version = release(37) { minorApiLevel = 2 } }
    defaultConfig { minSdk = 26 }
    buildFeatures { compose = true }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    publishing { singleVariant("release") { withSourcesJar() } }
}

dependencies {
    implementation(platform("androidx.compose:compose-bom:2026.09.00"))
    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.foundation:foundation")
    implementation("androidx.compose.ui:ui")
    implementation("androidx.compose.ui:ui-tooling-preview")
    debugImplementation("androidx.compose.ui:ui-tooling")
}

publishing {
    publications {
        register<MavenPublication>("release") {
            artifactId = "design-system"
            afterEvaluate { from(components["release"]) }
            pom {
                name.set("Wardo Design System")
                description.set("Wardo Jetpack Compose components, tokens and icons")
                url.set("https://github.com/EduSicsu/Wardo-DesignSystem")
            }
        }
    }
    repositories {
        // Set by the release workflow; absent locally, so only publishToMavenLocal runs.
        providers.environmentVariable("WARDO_MAVEN_URL").orNull?.let { target ->
            maven {
                name = "wardo"
                url = uri(target)
                credentials {
                    username = providers.environmentVariable("WARDO_MAVEN_USER").orNull
                    password = providers.environmentVariable("WARDO_MAVEN_TOKEN").orNull
                }
            }
        }
    }
}
