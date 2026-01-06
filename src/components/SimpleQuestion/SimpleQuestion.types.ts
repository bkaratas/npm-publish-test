/**
 * Seçenek (choice) tipi
 */
export interface Choice {
  /** Benzersiz tanımlayıcı */
  id: string | number;
  /** Görüntülenecek metin */
  text: string;
  /** Opsiyonel: ek veri */
  data?: Record<string, unknown>;
}

/**
 * SimpleQuestion component props
 */
export interface SimpleQuestionProps {
  /** Soru başlığı */
  title: string;
  /** Seçenekler listesi */
  choices: Choice[];
  /** Seçim yapılıp gönderildiğinde çağrılır */
  onSubmit?: (choice: Choice) => void;
  /** Gönder butonu metni */
  submitText?: string;
  /** Opsiyonel: başlangıçta seçili olan seçenek ID'si */
  defaultSelectedId?: string | number;
  /** Opsiyonel: component'i devre dışı bırak */
  disabled?: boolean;
  /** Opsiyonel: ek CSS class'ı */
  className?: string;
}

