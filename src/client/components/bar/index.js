import React from 'react';
import SearchBar from './search';
import UserBar from './user';
import { UserConsumer } from '../context/user';

//import { UserConsumer } from '../context';

const Bar = () => {
  return (
    <div className="topbar">
      <div className="inner">
        <SearchBar/>
        <UserConsumer>
          <UserBar />
        </UserConsumer>
      </div>
    </div>
  );
}

export default Bar
