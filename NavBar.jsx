import { useSelector } from 'react-redux'
import { AppBar, Toolbar, Typography, Button, Badge } from '@mui/material'
import { ShoppingCart as ShoppingCartIcon } from '@mui/icons-material'
import { NavLink } from 'react-router-dom'

const NavBar = () => {
  const savedCount = useSelector(state => state.saved.items.length)

  return (
    <AppBar position="static">
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Typography variant="h6" component={NavLink} to="/" color="inherit" sx={{ textDecoration: 'none' }}>
          FoodFacts
        </Typography>
        <Button
          component={NavLink}
          to="/saved"
          color="inherit"
          sx={{ textTransform: 'none' }}
        >
          <Badge badgeContent={savedCount} color="secondary">
            <ShoppingCartIcon />
          </Badge>
          Saved Items ({savedCount})
        </Button>
      </Toolbar>
    </AppBar>
  )
}

export default NavBar

