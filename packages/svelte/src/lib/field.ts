export type Messages = {hint?: string; error?: string};

/**
 * What a control needs for its hint or error (the error replaces the hint):
 * aria-invalid, and aria-describedby with the message's id after the user's own.
 */
export function messageProps(
  id: string,
  {hint, error}: Messages,
  describedBy?: string | null,
): {'aria-describedby'?: string; 'aria-invalid'?: 'true'} {
  const messageId = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  const ids = [describedBy, messageId].filter(Boolean).join(' ');
  return {
    'aria-describedby': ids || undefined,
    'aria-invalid': error ? 'true' : undefined,
  };
}
