import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Container, Grid, CircularProgress, Typography, Alert } from '@mui/material'
import FoodCard from '../components/FoodCard.jsx'
import SearchBar from '../components/SearchBar.jsx'

const HomePage = () => {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (query) {
      setLoading(true)
      setError('')
      axios.get(`https://api.calorieninjas.com/v1/nutrition?query=${encodeURIComponent(query)}`, {
        headers: { 'X-Api-Key': 'YOUR_API_KEY' } // Replace with your key
      })
      .then(response => {
        setProducts(response.data.items || [])
        setLoading(false)
      })
      .catch(err => {
        setError('Failed to fetch data')
        setLoading(false)
      })
    }
  }, [query])

  if (!query) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          FoodFacts
        </Typography>
        <Typography variant="body1">
          Search for a food to get its nutrition information.
        </Typography>
      </Container>
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <SearchBar />
      {error && <Alert severity="error">{error}</Alert>}
      {loading ? (
        <CircularProgress sx={{ display: 'block', mx: 'auto', mt: 8 }} />
      ) : products.length === 0 ? (
        <Typography variant="h6" sx={{ mt: 4, textAlign: 'center' }}>
          No results found for "{query}"
        </Typography>
      ) : (
        <Grid container spacing={3} sx={{ mt: 2 }}>
          {products.map(product => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <FoodCard product={product} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  )
}

export default HomePage

