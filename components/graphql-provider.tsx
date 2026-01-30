import React, { useMemo } from 'react';
import { Client, cacheExchange, fetchExchange, Provider } from 'urql';
import { Platform } from 'react-native';

// GraphQL server URL - adjust for your local network
// For iOS simulator: http://localhost:4000
// For Android emulator: http://10.0.2.2:4000
// For physical device: http://YOUR_LOCAL_IP:4000
const getGraphQLUri = () => {
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:4000';
  }
  // iOS simulator and web
  return 'http://localhost:4000';
};

export function GraphQLProvider({ children }: { children: React.ReactNode }) {
  const client = useMemo(
    () =>
      new Client({
        url: getGraphQLUri(),
        exchanges: [cacheExchange, fetchExchange],
      }),
    []
  );

  return <Provider value={client}>{children}</Provider>;
}
