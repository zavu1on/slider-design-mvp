![Demo](demo.gif)

# 🎨 Slider Design MVP

MVP of an online presentation design service.  
A minimalistic Canva-like editor running in the browser.

## ⚙️ Tech Stack

- Next.js + TypeScript
- TailwindCSS
- Zustand (state management)
- Moveable + Selectable (element manipulation)

## ✨ Features

The editor allows you to create presentations, add images to slides, work with a rich text editor, position elements with precision, and insert geometric shapes.

## 💪 Strengths

The project follows a clean FSD architecture and provides a highly optimized editor experience with no unnecessary re-renders.

## 🔮 Roadmap

### 🌎 Global

- [ ] Replace authentication with OAuth and store tokens in DB
- [ ] Add presentation templates

### 🧪 Tests

#### Unit

**Shared**

- [x] getTargetId
- [x] RichTextEditor
- [x] stringToStyle
- [x] Card
- [x] Form

**Features**

- [x] SliderHeader
- [ ] ImageLoader
- [ ] ElementEditor
- [ ] ProjectNameInput
- [ ] SlidePresenter

**Entities**

- [ ] TextViewer
- [ ] RenderElement

#### Integration

- [ ] SlideEditor (Canvas)
- [ ] SlideDetail (EditorSidebar)

#### E2E

- [ ] Login
- [ ] Add new slide
- [ ] Canvas editing
- [ ] View final presentation

## 🚀 Getting Started

```bash
yarn
yarn dev
```

## 📜 License

[MIT](LICENCE)
