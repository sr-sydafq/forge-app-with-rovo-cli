import React, { useEffect, useState, useCallback } from 'react';
import ForgeReconciler, { Text, Box, Stack, Button, Em } from '@forge/react';
import { invoke } from '@forge/bridge';

// App renders a greeting and a random quote fetched from a backend resolver.
// UI Kit components must be imported from @forge/react. Do not use native HTML tags.
const App = () => {
  const [helloText, setHelloText] = useState(null);
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchHello = useCallback(async () => {
    try {
      const txt = await invoke('getText', { example: 'my-invoke-variable' });
      setHelloText(txt);
    } catch (e) {
      setHelloText('');
    }
  }, []);

  const fetchQuote = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const q = await invoke('getRandomQuote');
      setQuote(q);
    } catch (e) {
      setError('Failed to fetch a quote.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Fetch both greeting and initial quote on mount
    fetchHello();
    fetchQuote();
  }, [fetchHello, fetchQuote]);

  return (
    <Stack space="space.200">
      <Box>
        <Text>{helloText ? helloText : 'Loading...'}</Text>
      </Box>

      <Box>
        {error && <Text>{error}</Text>}
        {!error && (
          <Stack space="space.100">
            <Text>
              {loading && 'Fetching a fresh quote...'}
              {!loading && quote && (
                <>
                  “{quote.text}” <Em>— {quote.author}</Em>
                </>
              )}
              {!loading && !quote && 'No quote yet.'}
            </Text>

            <Button appearance="primary" onClick={fetchQuote} isDisabled={loading}>
              {loading ? 'Rolling the dice…' : 'Generate another quote'}
            </Button>
          </Stack>
        )}
      </Box>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
