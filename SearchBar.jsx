import { useSearchParams } from 'react-router-dom'
import { TextField, Button, Stack } from '@mui/material'
import { Search as SearchIcon } from '@mui/icons-material'

const SearchBar = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''

  const handleSubmit = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const q = formData.get('q').trim()
    if (q) {
      setSearchParams({ q })
    }
  }

  return (
    <Stack component="form" onSubmit={handleSubmit} direction="row" spacing={2} sx={{ mb: 4 }}>
      <TextField
        name="q"
        label="Search food"
        variant="outlined"
        fullWidth
        defaultValue={query}
        sx={{ maxWidth: 400 }}
      />
      <Button type="submit" variant="contained" startIcon={<SearchIcon />}>
        Search
      </Button>
    </Stack>
  )
}

export default SearchBar

