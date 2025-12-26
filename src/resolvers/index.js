import Resolver from '@forge/resolver';

const resolver = new Resolver();

// Simple example resolver returning a static string
resolver.define('getText', (req) => {
  console.log('getText called with:', req);
  return 'Hello, world!';
});

// New resolver: returns a random quote from a curated list.
// Keeping the list server-side avoids shipping unnecessary data to the client
// and makes it easy to expand/maintain later or swap to an external API.
resolver.define('getRandomQuote', () => {
  // A small curated set of quotes. In production you could store these
  // elsewhere or call an external API (with appropriate scopes/egress).
  const quotes = [
    { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
    { text: 'Whether you think you can, or you think you can’t—you’re right.', author: 'Henry Ford' },
    { text: 'Simplicity is the soul of efficiency.', author: 'Austin Freeman' },
    { text: 'Make it work, make it right, make it fast.', author: 'Kent Beck' },
    { text: 'If you are not embarrassed by the first version of your product, you’ve launched too late.', author: 'Reid Hoffman' },
    { text: 'Programs must be written for people to read, and only incidentally for machines to execute.', author: 'Harold Abelson' },
    { text: 'In the middle of difficulty lies opportunity.', author: 'Albert Einstein' },
    { text: 'First, solve the problem. Then, write the code.', author: 'John Johnson' }
  ];

  const idx = Math.floor(Math.random() * quotes.length);
  const chosen = quotes[idx];

  // Return a simple shape that the UI can render
  return {
    text: chosen.text,
    author: chosen.author,
  };
});

export const handler = resolver.getDefinitions();
