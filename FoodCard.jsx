import { useNavigate } from 'react-router-dom'
import { Card, CardActionArea, CardContent, CardMedia, Typography, Chip } from '@mui/material'

const FoodCard = ({ product }) => {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/detail/${product.id}`)
  }

  const calories = product.calories_per_serving || 0

  return (
    <Card onClick={handleClick} sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea sx={{ flexGrow: 1 }}>
        <CardMedia
          component="img"
          height="140"
          image={`https://source.unsplash.com/300x140/?${product.name}`}
          alt={product.name}
        />
        <CardContent sx={{ p: 2, pb: '24px !important' }}>
          <Typography gutterBottom variant="h6" component="div">
            {product.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {product.serving_size_g}g
          </Typography>
          <Chip label={`${calories} cal`} color="primary" sx={{ mt: 1 }} />
        </CardContent>
      </CardActionArea>
    </Card>
  )
}

export default FoodCard

