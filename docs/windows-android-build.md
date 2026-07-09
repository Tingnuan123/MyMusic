# Windows Android Build Guide

This guide describes how to prepare a Windows environment for building Shukhra Music for Android.

## Required Tools

1. Install Git from the official Git website.
2. Install Node.js LTS from the official Node.js website.
3. Install pnpm:

```powershell
npm install -g pnpm
```

4. Install JDK 17.
5. Install Android Studio.
6. In Android Studio, install an Android SDK Platform version supported by this project.
7. In Android Studio, install Android SDK Build Tools.

## Environment Variables

Configure these user or system environment variables in Windows.

```powershell
$env:JAVA_HOME = "<JDK 17 install directory>"
$env:ANDROID_HOME = "<Android SDK install directory>"
```

Add these entries to `Path`:

```text
%JAVA_HOME%\bin
%ANDROID_HOME%\platform-tools
%ANDROID_HOME%\emulator
%ANDROID_HOME%\cmdline-tools\latest\bin
```

After changing environment variables, open a new PowerShell window before running build commands.

## Install Dependencies

From the repository root:

```powershell
pnpm install
```

## Checks

From the repository root:

```powershell
pnpm run lint
pnpm exec tsc --noEmit
```

## Debug Build

```powershell
cd android
.\gradlew.bat assembleDebug
```

Debug APK output:

```text
android\app\build\outputs\apk\debug\app-debug.apk
```

## Release APK Build

```powershell
cd android
.\gradlew.bat assembleRelease
```

Release APK output:

```text
android\app\build\outputs\apk\release\app-release.apk
```

Release signing is not configured by this guide. Do not commit keystores, `.jks` files, signing passwords, tokens, or `.env` files to the repository.
