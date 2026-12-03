# Viora Studio UI

A live preview environment for the UI component libraries maintained by Viora Studio. It showcases the shared design language across React Web and React Native.

[**Preview Website**](https://viora-studio.github.io/template-preview/)

## UI libraries

Viora Studio maintains two separate component libraries, each designed for its own platform.

| Library | Platform | Technologies |
| --- | --- | --- |
| [`@viora-studio/ui-react`](https://github.com/viora-studio/ui-react) | React Web | React, Next.js and Vite |
| [`@viora-studio/ui-react-native`](https://github.com/viora-studio/ui-react-native) | React Native | React Native, Expo and Uniwind |

### React Web

[`@viora-studio/ui-react`](https://github.com/viora-studio/ui-react) provides reusable UI components for React web applications. It is framework-independent and can be used with frameworks and build tools such as Next.js and Vite.

### React Native

[`@viora-studio/ui-react-native`](https://github.com/viora-studio/ui-react-native) provides reusable components for native applications built with React Native. It is designed to work with Expo and Uniwind without depending on Expo Router.

## Project structure

The libraries share the same design principles while keeping their implementations platform-specific:

- **React Web** components are maintained in `ui-react`.
- **React Native** components are maintained in `ui-react-native`.
- This repository provides the preview environment for showcasing the components.

## Run locally

```bash
pnpm install
pnpm dev
```

## License

This project is licensed under the [MIT License](LICENSE).

Copyright (c) 2026 Viora Studio
