import { ApolloClient } from '@apollo/client';
import { InMemoryCache } from '@apollo/client';

//import { InMemoryCache } from 'apollo-cache-inmemory';
//import { HttpLink } from 'apollo-link-http';
import { HttpLink } from '@apollo/client';

//import { onError } from 'apollo-link-error';

import { onError } from '@apollo/client/link/error';


//import { ApolloLink } from 'apollo-link';

import { ApolloLink } from '@apollo/client';


import { gql } from '@apollo/client';











//import { ApolloClient, InMemoryCache, from, HttpLink } from '@apollo/client';
//import { onError } from "@apollo/client/link/error";

const AuthLink = (operation, next) => {
  const token = localStorage.getItem('jwt');
  if(token) {
    operation.setContext(context => ({
      ...context,
      headers: {
        ...context.headers,
        Authorization: `Bearer ${token}`,
      },
    }));
  }
  return next(operation);
};

const client = new ApolloClient({
  link: from([
    onError(({ graphQLErrors, networkError }) => {
      if (graphQLErrors) {
        graphQLErrors.map(({ message, locations, path, extensions }) => {
          if(extensions.code === 'UNAUTHENTICATED') {
            localStorage.removeItem('jwt');
            client.clearStore()
          }
          console.log(`[GraphQL error]: Message: ${message}, Location:
          ${locations}, Path: ${path}`);
        });
        if (networkError) {
          console.log(`[Network error]: ${networkError}`);
        }
      }
    }),
    AuthLink,
    new HttpLink({
      uri: 'http://ec2-18-236-158-34.us-west-2.compute.amazonaws.com:8000/graphql',
      credentials: 'same-origin',
    }),
 ]),
 cache: new InMemoryCache(),
});

export default client;
