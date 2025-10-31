import DOMPurify from 'dompurify'

/**
 * Sanitize user input to prevent XSS attacks
 * Removes dangerous HTML/JavaScript while preserving safe content
 */
export function sanitizeInput(input: string): string {
  return DOMPurify.sanitize(input, {
    ALLOWED_TAGS: [], // No HTML tags allowed
    ALLOWED_ATTR: [], // No attributes allowed
    KEEP_CONTENT: true, // Keep text content
  })
}

/**
 * Sanitize message content for display
 * Allows basic formatting but removes scripts and dangerous content
 */
export function sanitizeMessage(content: string): string {
  return DOMPurify.sanitize(content, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'br'], // Only basic formatting
    ALLOWED_ATTR: [], // No attributes
  })
}
