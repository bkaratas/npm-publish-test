# simple-question-react

A simple and customizable questionnaire component for React with TypeScript support.

## Features

- 🎯 **Simple to Use** - Minimal API for quick integration
- 📝 **TypeScript** - Full type safety and IntelliSense support
- 🎨 **Customizable** - CSS Custom Properties for theming
- 🌙 **Dark Mode** - Automatic system preference support
- ♿ **Accessibility** - ARIA attributes and keyboard navigation
- 📦 **Tree-shakeable** - Only bundle what you use

## Installation

```bash
npm install simple-question-react
```

## Usage

### Basic Usage

```tsx
import { SimpleQuestion } from 'simple-question-react';
import 'simple-question-react/styles.css';

function App() {
  const handleSubmit = (choice) => {
    console.log('Selected:', choice);
  };

  return (
    <SimpleQuestion
      title="What is your favorite color?"
      choices={[
        { id: 1, text: 'Red' },
        { id: 2, text: 'Blue' },
        { id: 3, text: 'Green' },
        { id: 4, text: 'Yellow' },
      ]}
      onSubmit={handleSubmit}
    />
  );
}
```

### Advanced Usage

```tsx
import { SimpleQuestion } from 'simple-question-react';
import type { Choice } from 'simple-question-react';
import 'simple-question-react/styles.css';

function Survey() {
  const handleSubmit = (choice: Choice) => {
    console.log('ID:', choice.id);
    console.log('Text:', choice.text);
    console.log('Data:', choice.data);
  };

  return (
    <SimpleQuestion
      title="Would you recommend this product to your friends?"
      choices={[
        { id: 'yes', text: 'Yes, definitely', data: { score: 10 } },
        { id: 'maybe', text: 'Maybe', data: { score: 5 } },
        { id: 'no', text: 'No', data: { score: 0 } },
      ]}
      onSubmit={handleSubmit}
      submitText="Continue"
      defaultSelectedId="maybe"
      className="my-custom-class"
    />
  );
}
```

## API

### SimpleQuestion Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `title` | `string` | ✅ | - | Question title |
| `choices` | `Choice[]` | ✅ | - | List of choices |
| `onSubmit` | `(choice: Choice) => void` | ❌ | - | Called when a choice is submitted |
| `submitText` | `string` | ❌ | `"Submit"` | Submit button text |
| `defaultSelectedId` | `string \| number` | ❌ | - | Initially selected choice ID |
| `disabled` | `boolean` | ❌ | `false` | Disables the component |
| `className` | `string` | ❌ | - | Additional CSS class |

### Choice Type

```typescript
interface Choice {
  id: string | number;             // Unique identifier
  text: string;                    // Display text
  data?: Record<string, unknown>;  // Optional additional data
}
```

## Customization

### CSS Custom Properties

Customize the component using CSS variables:

```css
.simple-question {
  /* Colors */
  --sq-primary-color: #3b82f6;      /* Primary color (blue) */
  --sq-primary-hover: #2563eb;
  --sq-text-color: #1f2937;
  --sq-background: #ffffff;

  /* Dimensions */
  --sq-max-width: 600px;
  --sq-padding: 32px;
  --sq-border-radius: 16px;

  /* Typography */
  --sq-font-family: 'Inter', sans-serif;
  --sq-title-size: 20px;
}
```

### All CSS Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `--sq-primary-color` | `#10b981` | Primary theme color |
| `--sq-primary-hover` | `#059669` | Hover state color |
| `--sq-text-color` | `#111827` | Title text color |
| `--sq-text-secondary` | `#374151` | Secondary text color |
| `--sq-border-color` | `#e5e7eb` | Border color |
| `--sq-background` | `#ffffff` | Background color |
| `--sq-max-width` | `500px` | Maximum width |
| `--sq-padding` | `24px` | Inner padding |
| `--sq-border-radius` | `12px` | Border radius |
| `--sq-font-family` | `system-ui` | Font family |

## TypeScript

The package provides full TypeScript support:

```typescript
import { SimpleQuestion } from 'simple-question-react';
import type { SimpleQuestionProps, Choice } from 'simple-question-react';

// Type-safe props
const props: SimpleQuestionProps = {
  title: 'Question',
  choices: [{ id: 1, text: 'Option' }],
};

// Type-safe callback
const handleSubmit = (choice: Choice) => {
  // choice.id, choice.text, choice.data are all typed
};
```

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## License

MIT © Berat Karatas
