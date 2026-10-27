export function spamReasons(input: {
  names?: string[];
  message?: string;
  email?: string;
  phone?: string;
  fields?: Record<string, string>;
  sentAt?: string | number;
  timing?: boolean;
  now?: number;
}): string[];
