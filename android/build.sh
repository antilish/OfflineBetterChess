#!/usr/bin/env bash
# OfflineBetterChess Android APK derleme betiği (Gradle yok; doğrudan Android SDK araçlarıyla).
# Gerekli: JDK 17 + Android SDK (platforms;android-34, build-tools;34.0.0)
# Kullanım: bash satranc/android/build.sh
set -e

# Kısa (8.3) yol: kullanıcı adında Türkçe karakter varsa Windows araçları yol bulamıyor.
TC="${ANDROID_TOOLCHAIN:-$(cygpath -d "$(cygpath -m "$LOCALAPPDATA")" | tr '\\\\' '/')/android-toolchain}"
JDK="$(ls -d "$TC"/jdk-17* | head -1)"
SDK="$TC/sdk"
BT="$SDK/build-tools/34.0.0"
ANDROID_JAR="$SDK/platforms/android-34/android.jar"
export JAVA_HOME="$JDK"
export PATH="$(cygpath -u "$JDK")/bin:$PATH"
echo "Araç zinciri: $TC"
echo "JAVA_HOME: $JAVA_HOME"

HERE="$(cd "$(dirname "$0")" && pwd)"
cd "$HERE"

# Uygulamanın içine gömülecek tek dosyalık sürüm
mkdir -p assets
cp ../tek-dosya.html assets/index.html
if [ -f ../deniz.png ]; then cp ../deniz.png assets/deniz.png; fi

rm -rf build
mkdir -p build/classes build/dex build/gen

echo "[1/6] Kaynaklar derleniyor..."
"$BT/aapt2.exe" compile --dir res -o build/res.zip

echo "[2/6] APK paketleniyor (manifest + kaynaklar + varlıklar)..."
"$BT/aapt2.exe" link \
  -o build/base.apk \
  -I "$ANDROID_JAR" \
  --manifest AndroidManifest.xml \
  -A assets \
  --java build/gen \
  build/res.zip

echo "[3/6] Java kodu derleniyor..."
javac -encoding UTF-8 -source 8 -target 8 -Xlint:-options \
  -classpath "$ANDROID_JAR" \
  -d build/classes \
  src/com/alideniz/offlinebetterchess/MainActivity.java

echo "[4/6] DEX üretiliyor..."
"$BT/d8.bat" --lib "$ANDROID_JAR" --min-api 24 \
  --output build/dex \
  build/classes/com/alideniz/offlinebetterchess/*.class

echo "[5/6] DEX APK'ya ekleniyor..."
jar --update --file build/base.apk -C build/dex classes.dex
"$BT/zipalign.exe" -f 4 build/base.apk build/aligned.apk

echo "[6/6] İmzalanıyor..."
KS="offlinebetterchess.keystore"
if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -alias satranc -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass satranc123 -keypass satranc123 \
    -dname "CN=OfflineBetterChess, OU=AI Ekip, O=OfflineBetterChess, L=, S=, C=TR"
fi
"$BT/apksigner.bat" sign --ks "$KS" --ks-key-alias satranc \
  --ks-pass pass:satranc123 --key-pass pass:satranc123 \
  --out "$HERE/../OfflineBetterChess.apk" build/aligned.apk

"$BT/apksigner.bat" verify --verbose "$HERE/../OfflineBetterChess.apk" | head -6
echo "HAZIR: $(cd .. && pwd)/OfflineBetterChess.apk ($(stat -c %s ../OfflineBetterChess.apk) bayt)"
