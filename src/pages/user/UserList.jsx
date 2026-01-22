import React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Table from '@mui/material/Table';
const UserList = () => {
  return (
    <>
    <Table>
      <List>
        <ListItem>
          <ListItemText primary="User 1" secondary="Email: user1@example.com" />
        </ListItem>
        <ListItem>
          <ListItemText primary="User 2" secondary="Email: user2@example.com" />
        </ListItem>
      </List>

    </Table>
    </>
  );
};

export default UserList;
