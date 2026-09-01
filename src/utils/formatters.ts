import { VaultDocument } from '../types/documents';

export const formatDocumentType = (
  type: VaultDocument['type'],
): string => {
  const labels: Record<VaultDocument['type'], string> = {
    pdf: 'PDF',
    image: 'Image',
    word: 'DOCX',
    spreadsheet: 'XLSX',
    other: 'File',
  };

  return labels[type];
};

export const getExpiryLabel = (
  expiresAt?: string,
): string => {
  if (!expiresAt) {
    return 'No expiry date';
  }

  const diff = Math.ceil(
    (new Date(expiresAt).getTime() - Date.now()) /
      86400000,
  );

  if (diff < 0) {
    return `Expired ${Math.abs(diff)}d ago`;
  }

  if (diff === 0) {
    return 'Expires today';
  }

  if (diff === 1) {
    return 'Expires tomorrow';
  }

  if (diff <= 30) {
    return `Expires in ${diff}d`;
  }

  return `Expires ${new Date(
    expiresAt,
  ).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })}`;
};

export const formatRelativeDate = (
  date: string,
): string => {
  const diff = Math.floor(
    (Date.now() - new Date(date).getTime()) /
      86400000,
  );

  if (diff <= 0) {
    return 'Today';
  }

  if (diff === 1) {
    return 'Yesterday';
  }

  if (diff < 7) {
    return `${diff} days ago`;
  }

  return new Date(date).toLocaleDateString(
    undefined,
    {
      month: 'short',
      day: 'numeric',
    },
  );
};

export const maskEmail = (
  email: string,
): string => {
  const [name, domain] = email.split('@');

  if (!name || !domain || name.length < 3) {
    return email;
  }

  return `${name.slice(0, 2)}${'•'.repeat(
    Math.max(2, name.length - 2),
  )}@${domain}`;
};