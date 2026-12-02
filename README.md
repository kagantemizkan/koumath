<img src="https://github.com/user-attachments/assets/2a5ebee7-65c8-4fe6-8c09-eb2fde5864ef" alt="koumath" width="370">

## About Project

This project is a Photomath inspired app that crops the selected area and send it to the backend that handels the all the logic for solving the math problem. It provides camera recognition to analyze handwritten mathematical equations and expressions, manual input capabilities, and interactive graphing features for comprehensive mathematical problem solving.

## Features

- **Camera Recognition**: Capture handwritten math problems using your device's camera
- **Manual Input**: Type mathematical functions and equations directly
- **Function Presets**: Quick access to common mathematical functions
- **Interactive Graphing**: Visualize functions with pan, zoom, and coordinate exploration
- **LaTeX Rendering**: Beautiful mathematical notation display
- **Coordinate System**: Interactive graph exploration with touch coordinates
- **Multiple Equation Types**: Support for polynomials, trigonometric functions, limits, and more

## Screenshots

<p align="center">
<img width="300"  alt="S1" src="https://github.com/user-attachments/assets/63aa9796-cc61-4b10-a4ff-f4519be8227d" />
<img width="300"  alt="S2" src="https://github.com/user-attachments/assets/558de7c8-453a-43d6-ac28-97b505b05a68" />
<img width="300"  alt="S5" src="https://github.com/user-attachments/assets/7da6324d-93df-4a1e-9981-1b163a822d2a" />
<img width="300"  alt="S3" src="https://github.com/user-attachments/assets/bbe42fd7-b112-4c4a-ba68-993c930b486d" />
<img width="300"  alt="S4" src="https://github.com/user-attachments/assets/75e22cd7-424f-4417-942d-cf4bac0c0100" />
<img width="300"  alt="S6" src="https://github.com/user-attachments/assets/cad93ac0-90d9-4eb7-8ae8-8d988c39e1d1" />
<img width="300"  alt="S7" src="https://github.com/user-attachments/assets/11c664d9-3b50-4727-a657-291335df4987" />
</p>

## Technologies Used

- **React Native** - Core mobile framework
- **Expo Router** - Navigation and routing
- **React Native Vision Camera** - Camera functionality
- **Skia & Canvas** - High-performance graphics rendering
- **React Native Reanimated** - Smooth animations and gestures
- **React Native Gesture Handler** - Touch gesture recognition
- **Bottom Sheet** - Interactive bottom sheet components
- **MathJax** - Mathematical notation rendering
- **MathJS** - Mathematical expression evaluation
- **Expo Image Manipulator** - Image processing and cropping
- **React Native Vector Icons** - UI iconography
- **Linear Gradient** - Visual effects and overlays

## Installation and Setup

1. Clone this repository.
2. Install dependencies using `npm install`.
3. Set up the environment (Xcode or Android Studio).
4. Start the app using `npm run start`.

## Release Build (Android)

Release signing keys are not stored in this repository. Add these to `~/.gradle/gradle.properties` (or pass them as `-P` flags):

```properties
KOUMATH_RELEASE_STORE_FILE=/absolute/path/to/koumath-release.jks
KOUMATH_RELEASE_KEY_ALIAS=koumath
KOUMATH_RELEASE_STORE_PASSWORD=...
KOUMATH_RELEASE_KEY_PASSWORD=...
```

Then run `cd android && ./gradlew assembleRelease bundleRelease`. Without these properties the release build is unsigned.

Camera and gallery solving need the backend server; typed equations, presets and graphs work offline.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request
