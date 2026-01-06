# @bkaratas/questionnaire-test

Basit ve özelleştirilebilir questionnaire (anket) component'i - React için.

## Özellikler

- 🎯 **Basit Kullanım** - Minimal API ile hızlı entegrasyon
- 📝 **TypeScript** - Full type safety ve IntelliSense desteği
- 🎨 **Özelleştirilebilir** - CSS Custom Properties ile tema desteği
- 🌙 **Dark Mode** - Otomatik sistem tercihi desteği
- ♿ **Accessibility** - ARIA attributes ve keyboard navigation
- 📦 **Tree-shakeable** - Sadece kullandığın kadar bundle

## Kurulum

### 1. Registry Ayarı

Projenizde `.npmrc` dosyası oluşturun:

```bash
@bkaratas:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

### 2. Paketi Kurun

```bash
npm install @bkaratas/questionnaire-test
```

## Kullanım

### Temel Kullanım

```tsx
import { SimpleQuestion } from '@bkaratas/questionnaire-test';
import '@bkaratas/questionnaire-test/styles.css';

function App() {
  const handleSubmit = (choice) => {
    console.log('Seçilen:', choice);
  };

  return (
    <SimpleQuestion
      title="En sevdiğiniz renk hangisi?"
      choices={[
        { id: 1, text: 'Kırmızı' },
        { id: 2, text: 'Mavi' },
        { id: 3, text: 'Yeşil' },
        { id: 4, text: 'Sarı' },
      ]}
      onSubmit={handleSubmit}
    />
  );
}
```

### Gelişmiş Kullanım

```tsx
import { SimpleQuestion } from '@bkaratas/questionnaire-test';
import type { Choice } from '@bkaratas/questionnaire-test';
import '@bkaratas/questionnaire-test/styles.css';

function Survey() {
  const handleSubmit = (choice: Choice) => {
    console.log('ID:', choice.id);
    console.log('Text:', choice.text);
    console.log('Data:', choice.data);
  };

  return (
    <SimpleQuestion
      title="Bu ürünü arkadaşlarınıza tavsiye eder misiniz?"
      choices={[
        { id: 'yes', text: 'Evet, kesinlikle', data: { score: 10 } },
        { id: 'maybe', text: 'Belki', data: { score: 5 } },
        { id: 'no', text: 'Hayır', data: { score: 0 } },
      ]}
      onSubmit={handleSubmit}
      submitText="Devam Et"
      defaultSelectedId="maybe"
      className="my-custom-class"
    />
  );
}
```

## API

### SimpleQuestion Props

| Prop | Tip | Zorunlu | Default | Açıklama |
|------|-----|---------|---------|----------|
| `title` | `string` | ✅ | - | Soru başlığı |
| `choices` | `Choice[]` | ✅ | - | Seçenekler listesi |
| `onSubmit` | `(choice: Choice) => void` | ❌ | - | Seçim gönderildiğinde çağrılır |
| `submitText` | `string` | ❌ | `"Gönder"` | Gönder butonu metni |
| `defaultSelectedId` | `string \| number` | ❌ | - | Başlangıçta seçili seçenek ID'si |
| `disabled` | `boolean` | ❌ | `false` | Component'i devre dışı bırakır |
| `className` | `string` | ❌ | - | Ek CSS class'ı |

### Choice Type

```typescript
interface Choice {
  id: string | number;      // Benzersiz tanımlayıcı
  text: string;             // Görüntülenecek metin
  data?: Record<string, unknown>;  // Opsiyonel ek veri
}
```

## Özelleştirme

### CSS Custom Properties

Component'i CSS değişkenleriyle özelleştirebilirsiniz:

```css
.simple-question {
  /* Renkler */
  --sq-primary-color: #3b82f6;      /* Ana renk (mavi) */
  --sq-primary-hover: #2563eb;
  --sq-text-color: #1f2937;
  --sq-background: #ffffff;

  /* Boyutlar */
  --sq-max-width: 600px;
  --sq-padding: 32px;
  --sq-border-radius: 16px;

  /* Tipografi */
  --sq-font-family: 'Inter', sans-serif;
  --sq-title-size: 20px;
}
```

### Tüm CSS Değişkenleri

| Değişken | Default | Açıklama |
|----------|---------|----------|
| `--sq-primary-color` | `#10b981` | Ana tema rengi |
| `--sq-primary-hover` | `#059669` | Hover durumu rengi |
| `--sq-text-color` | `#111827` | Başlık metin rengi |
| `--sq-text-secondary` | `#374151` | İkincil metin rengi |
| `--sq-border-color` | `#e5e7eb` | Border rengi |
| `--sq-background` | `#ffffff` | Arka plan rengi |
| `--sq-max-width` | `500px` | Maksimum genişlik |
| `--sq-padding` | `24px` | İç boşluk |
| `--sq-border-radius` | `12px` | Köşe yuvarlaklığı |
| `--sq-font-family` | `system-ui` | Font ailesi |

## TypeScript

Paket full TypeScript desteği sunar:

```typescript
import { SimpleQuestion } from '@bkaratas/questionnaire-test';
import type { SimpleQuestionProps, Choice } from '@bkaratas/questionnaire-test';

// Type-safe props
const props: SimpleQuestionProps = {
  title: 'Soru',
  choices: [{ id: 1, text: 'Seçenek' }],
};

// Type-safe callback
const handleSubmit = (choice: Choice) => {
  // choice.id, choice.text, choice.data hepsi typed
};
```

## Browser Desteği

- Chrome (son 2 versiyon)
- Firefox (son 2 versiyon)
- Safari (son 2 versiyon)
- Edge (son 2 versiyon)

## Lisans

MIT © Berat Karatas

