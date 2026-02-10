# Bug Fixes & Issues Log

## 2026-02-03T13:36 - React Native Screens Build Error

### Problem
Android build failed with C++ compilation errors in `react-native-screens`:
```
fatal error: 'folly/dynamic.h' file not found
fatal error: 'ReactCommon/TurboModule.h' file not found
fatal error: 'react/renderer/components/view/ViewEventEmitter.h' file not found
```

The ninja/CMake build was failing because `react-native-screens` 3.34.0 couldn't find React Native's C++ headers when the New Architecture was enabled.

### Root Cause
- `react-native-screens` version 3.34.0 has incomplete CMake configuration for React Native 0.76.7's New Architecture
- The C++ codegen wasn't properly linking to React Native's native modules

### Solution
1. **Upgraded `react-native-screens`** from `3.34.0` → `4.4.0`:
   ```bash
   npm install react-native-screens@4.4.0
   ```

2. **Disabled New Architecture** in `android/gradle.properties`:
   ```properties
   newArchEnabled=false  # Was: newArchEnabled=true
   ```

3. **Cleaned native build cache**:
   ```bash
   Remove-Item -Recurse -Force android\app\.cxx
   Remove-Item -Recurse -Force android\app\build
   cd android; .\gradlew.bat clean
   ```

### Result
✅ Build succeeded, app running on emulator.

---

### ### 2. `react-native-maps` Build Error with New Architecture (RN 0.76)
**Date:** 2026-02-03
**Problem:**
Build failed with `cannot find symbol class ViewManagerWithGeneratedInterface` and C++ errors (`StyleSizeLength`) when compiling `react-native-maps` and `react-native-svg` with New Architecture enabled.
**Root Cause:**
- `ViewManagerWithGeneratedInterface` was removed in RN 0.76.
- `react-native-maps@1.27.1` and `v2.0.0-beta.15` (on New Arch) had compatibility issues with RN 0.76 regarding Yoga types (`StyleSizeLength` vs `StyleLength`).
**Solution:**
1. **Disabled New Architecture** in `android/gradle.properties`: `newArchEnabled=false`.
2. **Downgraded `react-native-maps`** to `1.24.0`. This version is stable on Old Architecture and does not attempt to use the incompatible New Arch interfaces.
**Result:**
App built successfully and launched on emulator.

---

## 2026-02-04T00:04 - AAPT2 Daemon Failure & Slow Builds

### Problem
Android release build failed with:
```
AAPT2 aapt2-8.6.0-11315950-windows Daemon #15: Daemon startup failed
Please check if you installed the Windows Universal C Runtime.
```
Build was also taking ~20 minutes due to building for all 4 architectures (ARM + x86).

### Root Cause
- AAPT2 daemon issues on Windows can occur due to corrupted gradle cache
- Building for `x86` and `x86_64` architectures is unnecessary for 99% of real devices
- Gradle parallel builds and caching were disabled

### Solution
1. **Stopped Gradle daemon and cleaned caches**:
   ```powershell
   .\gradlew --stop
   Remove-Item -Recurse -Force .gradle, build, app\build
   ```

2. **Optimized `android/gradle.properties`**:
   ```properties
   # Increased memory
   org.gradle.jvmargs=-Xmx4096m -XX:MaxMetaspaceSize=512m
   
   # Enable parallel builds
   org.gradle.parallel=true
   
   # Enable build cache
   org.gradle.caching=true
   
   # Build only ARM (covers 99% of devices)
   reactNativeArchitectures=armeabi-v7a,arm64-v8a
   ```

3. **Ran clean build**:
   ```powershell
   .\gradlew clean
   .\gradlew assembleRelease
   ```

### Result
✅ Build succeeded, APK created at `android/app/build/outputs/apk/release/app-release.apk` (52.5 MB)
✅ Build time significantly reduced by limiting architectures and enabling parallel builds.

---

## 2026-02-04T10:27 - Phase 2 Integration Fixes

### Problem
Kimi K2.5 completed Phase 2 (8 screens) but had minor issues:
1. Inconsistent primary color (`#06e0f9` vs `#00e5ff`)
2. Unused Lucide icon imports in some screens
3. Screens not wired to navigation

### Solution
1. **Standardized primary color** to `#00e5ff` in 3 files:
   - `ComplaintsInboxScreen.tsx`
   - `ResolutionScreen.tsx`
   - `ItemRatingsScreen.tsx`

2. **Removed unused imports** in `ComplaintsInboxScreen.tsx`:
   - Removed: `LayoutGrid`, `Receipt`, `BarChart3`

3. **Created 3 stack navigators**:
   - `OrdersNavigator.tsx` (LiveOrders, OrderHistory, OrderDetail)
   - `ComplaintsNavigator.tsx` (ComplaintsInbox, ComplaintDetail, Resolution)
   - `ReviewsNavigator.tsx` (ReviewsOverview, ReplyReview, ItemRatings)

4. **Updated MainTabNavigator** with 7 tabs:
   - Home, Orders, Menu, **Complaints**, **Reviews**, Insights, Settings

### Result
✅ TypeScript compiles successfully
✅ All 8 Phase 2 screens accessible via tab navigation
✅ Consistent color theme across all screens

---

## 2026-02-04T11:15 - Phase 3 Audit & Navigation Fix

### Problem
1. Kimi completed Phase 3 (10 screens) - needed audit
2. Navigation had 7 tabs instead of planned 5 tabs

### Phase 3 Audit Results
Kimi delivered 10 screens with:
- ✅ All files exist (Discounts: 4, Ads: 5, Finance: 1)
- ✅ TypeScript compiles successfully
- ✅ Correct primary color `#00e5ff` used throughout
- ✅ Index exports created for each module
- ✅ Proper patterns (SafeAreaView, StyleSheet.create, useTheme)

### Navigation Fix
**Before (7 tabs):** Home, Orders, Menu, Complaints, Reviews, Insights, Settings
**After (5 tabs):** Home, Orders, Menu, Insights, More

Created `MoreNavigator.tsx` that nests:
- Settings (hub screen)
- Complaints flow (Inbox → Detail → Resolution)
- Reviews flow (Overview → Reply → ItemRatings)

### Result
✅ 5-tab navigation matching implementation plan
✅ TypeScript compiles successfully
✅ All screens accessible via nested navigation

---

## 2026-02-04T11:38 - Phase 4 Audit (Settings & Support)

### Phase 4 Audit Results
Kimi delivered 7 screens with:
- ✅ Settings: EditProfileScreen, EditScheduleScreen, TimeOffScreen
- ✅ Support: HelpCenterScreen, FAQDetailScreen, RaiseTicketScreen, LiveChatScreen
- ✅ TypeScript compiles successfully (exit 0)
- ✅ Correct primary color `#00e5ff` (no `#06e0f9` found)
- ✅ Index exports created for both modules

### Total Screens Built: ~37 screens across 4 phases 🎉

---
