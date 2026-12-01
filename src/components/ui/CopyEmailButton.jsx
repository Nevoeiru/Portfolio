import { CheckIcon, CopyIcon } from '@icons';
import { useCopyToClipboard } from '@hooks';
import './CopyEmailButton.css';

export function CopyEmailButton({
  email = 'igorasilva.contact@gmail.com',
  compact = false,
}) {
  const { copied, copy } = useCopyToClipboard();

  const handleCopy = () => {
    copy(email);
  };

  const buttonClass = compact
    ? 'copy-email-btn copy-email-btn--compact'
    : 'copy-email-btn';

  return (
    <button
      type="button"
      className={buttonClass}
      onClick={handleCopy}
      aria-label={`Copiar e-mail ${email}`}
      title={`Copiar ${email}`}
    >
      {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
      <span>{copied ? 'E-mail copiado!' : email}</span>
    </button>
  );
}
