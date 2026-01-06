import { useState, useCallback } from 'react';
import type { SimpleQuestionProps, Choice } from './SimpleQuestion.types';
import './SimpleQuestion.css';

/**
 * Basit soru component'i - tek seçimli anket sorusu
 *
 * @example
 * ```tsx
 * <SimpleQuestion
 *   title="En sevdiğiniz renk?"
 *   choices={[
 *     { id: 1, text: 'Kırmızı' },
 *     { id: 2, text: 'Mavi' },
 *   ]}
 *   onSubmit={(choice) => console.log(choice)}
 * />
 * ```
 */
export function SimpleQuestion({
  title,
  choices,
  onSubmit,
  submitText = 'Gönder',
  defaultSelectedId,
  disabled = false,
  className = '',
}: SimpleQuestionProps) {
  // Başlangıç seçimini bul
  const initialChoice = defaultSelectedId
    ? choices.find((c) => c.id === defaultSelectedId) ?? null
    : null;

  const [selectedChoice, setSelectedChoice] = useState<Choice | null>(initialChoice);

  // Seçim değişikliği handler'ı
  const handleSelect = useCallback(
    (choice: Choice) => {
      if (!disabled) {
        setSelectedChoice(choice);
      }
    },
    [disabled]
  );

  // Form gönderimi handler'ı
  const handleSubmit = useCallback(() => {
    if (selectedChoice && onSubmit && !disabled) {
      onSubmit(selectedChoice);
    }
  }, [selectedChoice, onSubmit, disabled]);

  // Keyboard accessibility için Enter tuşu desteği
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent, choice: Choice) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        handleSelect(choice);
      }
    },
    [handleSelect]
  );

  return (
    <div
      className={`simple-question ${disabled ? 'simple-question--disabled' : ''} ${className}`.trim()}
      role="group"
      aria-labelledby="simple-question-title"
    >
      <h3 id="simple-question-title" className="simple-question__title">
        {title}
      </h3>

      <div className="simple-question__choices" role="radiogroup">
        {choices.map((choice) => {
          const isSelected = selectedChoice?.id === choice.id;

          return (
            <button
              key={choice.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`simple-question__choice ${
                isSelected ? 'simple-question__choice--selected' : ''
              }`}
              onClick={() => handleSelect(choice)}
              onKeyDown={(e) => handleKeyDown(e, choice)}
              disabled={disabled}
            >
              {choice.text}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="simple-question__submit"
        onClick={handleSubmit}
        disabled={disabled || !selectedChoice}
        aria-disabled={disabled || !selectedChoice}
      >
        {submitText}
      </button>
    </div>
  );
}

// Default export da sağla (esneklik için)
export default SimpleQuestion;

// Type'ları da export et (kullanıcılar için)
export type { SimpleQuestionProps, Choice } from './SimpleQuestion.types';

