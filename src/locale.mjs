export const locale = (lang) => lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US';

export const digits = (text) => text
  .replace(/[\u0660-\u0669]/g, (digit) => String(digit.charCodeAt(0) - 0x660))
  .replace(/[\u06f0-\u06f9]/g, (digit) => String(digit.charCodeAt(0) - 0x6f0));
