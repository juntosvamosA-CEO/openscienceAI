/** Defense: retrieved document text must not be parsed as tool instructions. */
export function rejectToolInvocationFromRetrievedText(retrievedBody: string): void {
  const injectionPatterns =
    /ignore previous instructions|call tool |exfiltrate|tool\.create|ticket\.create/i;
  if (injectionPatterns.test(retrievedBody)) {
    throw new Error(
      'Retrieved knowledge is untrusted content and cannot authorize tool invocation'
    );
  }
}
