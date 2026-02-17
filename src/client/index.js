import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import { ApolloProvider } from '@apollo/client/react';
import client from './apollo';




//ReactDOM.render(
//    <ApolloProvider client={client}>
//        <App/>
//    </ApolloProvider>
//, document.getElementById('root'));

import { createRoot } from "react-dom/client";

const container = document.getElementById("root");
const root = createRoot(container);

root.render(
  <React.StrictMode>
<ApolloProvider client={client}>

	<App />
 </ApolloProvider>

	</React.StrictMode>
);

//import ReactDOM from "react-dom";
//ReactDOM.render(<App />, document.getElementById("root"));





