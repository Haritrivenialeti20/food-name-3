import React from 'react'
import { Card, CardContent, Typography } from '@mui/material'

class ClassFoodCard extends React.Component {
  constructor(props) {
    super(props)
    this.state = { expanded: false }
    this.toggleExpanded = this.toggleExpanded.bind(this)
  }

  componentDidMount() {
    console.log('ClassFoodCard mounted')
  }

  componentWillUnmount() {
    console.log('ClassFoodCard unmounting')
  }

  toggleExpanded() {
    this.setState(prev => ({ expanded: !prev.expanded }))
  }

  render() {
    const { product } = this.props
    return (
      <Card>
        <CardContent>
          <Typography>{product.name}</Typography>
          {this.state.expanded && <Typography>{product.brand_name}</Typography>}
          <button onClick={this.toggleExpanded}>
            {this.state.expanded ? 'Collapse' : 'Expand'}
          </button>
        </CardContent>
      </Card>
    )
  }
}

export default ClassFoodCard
