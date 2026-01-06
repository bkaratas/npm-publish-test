/**
 * @bkaratas/questionnaire-test
 *
 * Basit questionnaire component kütüphanesi
 *
 * @example
 * ```tsx
 * import { SimpleQuestion } from '@bkaratas/questionnaire-test';
 * import '@bkaratas/questionnaire-test/styles.css';
 *
 * function App() {
 *   return (
 *     <SimpleQuestion
 *       title="Favori renginiz?"
 *       choices={[
 *         { id: 1, text: 'Kırmızı' },
 *         { id: 2, text: 'Mavi' },
 *       ]}
 *       onSubmit={(choice) => console.log(choice)}
 *     />
 *   );
 * }
 * ```
 */

// =============================================================================
// Component Exports
// =============================================================================
export { SimpleQuestion } from './components';

// Default export (alternatif kullanım için)
export { SimpleQuestionDefault as default } from './components';

// =============================================================================
// Type Exports
// =============================================================================
export type { SimpleQuestionProps, Choice } from './components';

// =============================================================================
// Version
// =============================================================================
export const VERSION = '1.0.0';
