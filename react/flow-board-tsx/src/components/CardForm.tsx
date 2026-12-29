import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';

interface CardFormProps {
  onSubmit: (text: string) => void;
  onCancel: () => void;
  placeholder?: string;
}

function CardForm({ onSubmit, onCancel, placeholder }: CardFormProps) {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(text);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Escape') onCancel();
  };

  return (
    <form className="card-form" onSubmit={handleSubmit}>
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        rows={2}
        onKeyDown={handleKeyDown}
      />
      <div className="card-form-actions">
        <button type="submit" className="btn-save" disabled={!text.trim()}>
          추가
        </button>
        <button type="button" className="btn-cancel" onClick={onCancel}>
          취소
        </button>
      </div>
    </form>
  );
}

export default CardForm;
