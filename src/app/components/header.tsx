import {
  Group,
  Button,
  Box,
  Text
} from '@mantine/core';
import classes from './header.module.css';

const Logout = ( {user}: {user: {username: string}} ) => { 
  return (
    <>
      <Text c='white'>{user.username}</Text>
      <form>
        <Button type="submit">Log out</Button>
      </form>
    </>
  )
}

const Login = () => {
  return (
    <a>
      <Button>Log in</Button>
    </a>
  )
}
  
export async function HeaderMenu() {
		return (
      <Box pt={15}>
      <header className={classes.header}>
        <Group justify="space-between" px={20}>
          <a href='/' className={classes.logo}>
            <Text size="lg" fw={700} c='white'>Cinema</Text>
          </a>
          <Group>
            <Logout user={{username: 'Ethan'}} />
          </Group>
        </Group>
      </header>
    </Box>
    )
}