import { Grid, Typography } from '@mui/material'

const NutritionRow = ({ label, value }) => {
  if (value == null) return null

  return (
    <Grid container alignItems="center">
      <Grid item xs={6}>
        <Typography variant="body1">{label}</Typography>
      </Grid>
      <Grid item xs={6} textAlign="right">
        <Typography variant="body1" fontWeight="bold">{value}g</Typography>
      </Grid>
    </Grid>
  )
}

export default NutritionRow

