import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { Paper, Typography, Button, Chip, Grid, Divider } from '@mui/material'
import { addItem, removeItem } from '../store/savedSlice.js'
import NutritionRow from '../components/NutritionRow.jsx'

const DetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const savedItems = useSelector(state => state.saved.items)
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    axios.get(`https://api.calorieninjas.com/v1/nutrition?query=${encodeURIComponent(id)}`, {
      headers: { 'X-Api-Key': 'YOUR_API_KEY' } // Replace
    }).then(response => {
      if (response.data.items && response.data.items.length > 0) {
        setProduct(response.data.items[0])
      } else {
        setError('Product not found')
      }
      setLoading(false)
    }).catch(() => {
      setError('Failed to load product')
      setLoading(false)
    })
  }, [id])

  if (loading) return <div>Loading...</div>
  if (error) return <div>{error}</div>

  const isSaved = savedItems.some(item => item.id === product.id)

  const handleSaveToggle = () => {
    if (isSaved) {
      dispatch(removeItem({ id: product.id }))
    } else {
      dispatch(addItem(product))
    }
  }

  return (
    <Paper sx={{ maxWidth: 800, mx: 'auto', p: 4, mt: 4 }}>
      <Button onClick={() => navigate('/')} sx={{ mb: 2 }}>Back to Search</Button>
      <Typography variant="h4" gutterBottom>{product.name}</Typography>
      <Typography variant="h6">Serving: {product.serving_size_g}g</Typography>
      <Chip label={`${product.calories_per_serving} cal`} color="primary" size="large" sx={{ mt: 2 }} />
      <Button 
        variant="contained" 
        onClick={handleSaveToggle} 
        sx={{ mt: 2 }}
      >
        {isSaved ? 'Remove' : 'Save'}
      </Button>
      <Divider sx={{ my: 4 }} />
      <Typography variant="h6" gutterBottom>Nutrition Facts</Typography>
      <Grid container spacing={2}>
        <NutritionRow label="Fat" value={product.fat_total_g} />
        <NutritionRow label="Carbs" value={product.carbohydrates_total_g} />
        <NutritionRow label="Protein" value={product.protein_g} />
        <NutritionRow label="Sodium" value={product.sodium_mg} />
        <NutritionRow label="Cholesterol" value={product.cholesterol_mg} />
      </Grid>
    </Paper>
  )
}

export default DetailPage

