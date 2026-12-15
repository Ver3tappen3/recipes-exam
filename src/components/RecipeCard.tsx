import { Link } from 'react-router-dom'
import type { Recipe } from '../types/recipe'

interface RecipeCardProps {
  recipe: Recipe
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes

  return (
    <article className="recipe-card">
      <Link to={`/recipes/${recipe.id}`} className="recipe-image-link">
        <img className="recipe-image" src={recipe.image} alt={recipe.name} />
      </Link>
      <div className="recipe-card-body">
        <div className="recipe-meta">
          <span>{recipe.cuisine}</span>
          <span>★ {recipe.rating.toFixed(1)}</span>
        </div>
        <h2><Link to={`/recipes/${recipe.id}`}>{recipe.name}</Link></h2>
        <div className="recipe-bottom">
          <span>⏱ {totalTime} мин.</span>
          <span>{recipe.difficulty}</span>
        </div>
      </div>
    </article>
  )
}