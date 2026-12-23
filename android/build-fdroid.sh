#!/usr/bin/env bash
# F-Droid / Linux için imzasız APK derleme betiği (Gradle yok; doğrudan Android SDK araçlarıyla).
# Gerekli: JDK 17+ ve Android SDK (platforms;android-34, build-tools;34.0.0), perl.
# Kullanım: ANDROID_HOME=/yol/android-sdk bash build-fdroid.sh
# Çıktı: build/OfflineBetterChess-unsigned.apk (imzayı F-Droid kendi anahtarıyla atar)
set -e

HERE="$(cd "$(dirname "$0")" && pwd)"
cd "$HERE"

SDK="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$1}}"
if [ -z "$SDK" ] || [ ! -d "$SDK" ]; then
  echo "Hata: Android SDK bulunamadı. ANDROID_HOME ayarlayın." >&2
  exit 1
fi

if [ -d "$SDK/build-tools/34.0.0" ]; then
  BT="$SDK/build-tools/34.0.0"
else
  BT="$(ls -d "$SDK"/build-tools/* 2>/dev/null | sort -V | tail -1)"
fi

if [ -f "$SDK/platforms/android-34/android.jar" ]; then
  ANDROID_JAR="$SDK/platforms/android-34/android.jar"
else
  PLAT="$(ls -d "$SDK"/platforms/android-[0-9]* 2>/dev/null | sort -V | tail -1)"
  ANDROID_JAR="$PLAT/android.jar"
fi

[ -x "$BT/aapt2" ] || { echo "Hata: aapt2 bulunamadı: $BT" >&2; exit 1; }
[ -f "$ANDROID_JAR" ] || { echo "Hata: android.jar bulunamadı: $ANDROID_JAR" >&2; exit 1; }

echo "SDK: $SDK"
echo "Build-tools: $BT"
echo "Platform: $ANDROID_JAR"

# Tek dosyalık sürüm (CSS/JS gömülü) kaynaktan üretilir
perl "$HERE/make-single.pl" "$HERE/.."
mkdir -p assets
cp ../tek-dosya.html assets/index.html
if [ -f ../deniz.png ]; then cp ../deniz.png assets/deniz.png; fi

rm -rf build
mkdir -p build/classes build/dex build/gen

echo "[1/5] Kaynaklar derleniyor..."
"$BT/aapt2" compile --dir res -o build/res.zip

echo "[2/5] APK paketleniyor (manifest + kaynaklar + varlıklar)..."
"$BT/aapt2" link \
  -o build/base.apk \
  -I "$ANDROID_JAR" \
  --manifest AndroidManifest.xml \
  -A assets \
  --java build/gen \
  build/res.zip

echo "[3/5] Java kodu derleniyor..."
javac -encoding UTF-8 -source 8 -target 8 -Xlint:-options \
  -classpath "$ANDROID_JAR" \
  -d build/classes \
  src/com/alideniz/offlinebetterchess/MainActivity.java

echo "[4/5] DEX üretiliyor..."
"$BT/d8" --lib "$ANDROID_JAR" --min-api 24 \
  --output build/dex \
  build/classes/com/alideniz/offlinebetterchess/*.class

if [ -n "$JAVA_HOME" ] && [ -x "$JAVA_HOME/bin/jar" ]; then
  JAR="$JAVA_HOME/bin/jar"
else
  JAR=jar
fi
"$JAR" --update --file build/base.apk -C build/dex classes.dex

echo "[5/5] Hizalanıyor..."
"$BT/zipalign" -f 4 build/base.apk build/OfflineBetterChess-unsigned.apk

echo "HAZIR (imzasız): $HERE/build/OfflineBetterChess-unsigned.apk ($(stat -c %s build/OfflineBetterChess-unsigned.apk) bayt)"
