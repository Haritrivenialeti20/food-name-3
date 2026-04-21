import { useSelector } from 'react-redux'
import { Container, Typography, Grid } from '@mui/material'
import { useDispatch } from 'react-redux'
import { removeItem } from '../store/savedSlice.js'
import FoodCard from '../components/FoodCard.jsx'

const SavedPage = () => {
  const savedItems = useSelector(state => state.saved.items)
  const dispatch = useDispatch()

  const handleRemove = (id) => {
    dispatch(removeItem({ id }))
  }

  if (savedItems.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h6">No saved items</Typography>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Saved Items ({savedItems.length})</Typography>
      <Grid container spacing={3}>
        {savedItems.map(product => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <FoodCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}

export default SavedPage

