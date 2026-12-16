// The AI engine the content assistant runs on. The Anthropic provider is
// configured only when APOS_ANTHROPIC_KEY is set, so the site still starts
// without a key: the assistant is then simply inactive.

export default {
  options: {
    providers: process.env.APOS_ANTHROPIC_KEY
      ? { anthropic: {} }
      : {}
  }
};
