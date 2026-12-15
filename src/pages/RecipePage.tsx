import { Link, useParams } from 'react-router-dom'
import Loader from '../components/Loader'
import { useGetRecipeByIdQuery } from '../api/recipesApi'

export default function RecipePage() {
  const { id } = useParams()
  const recipeId = Number(id)
  const validId = Number.isInteger(recipeId) && recipeId > 0
  const { data: recipe, isLoading, isError } = useGetRecipeByIdQuery(recipeId, {
    skip: !validId,
  })

  if (!validId || isError) {
    return (
      <section className="not-found">
        <h1>Рецепт не найден</h1>
        <p>Проверь адрес или вернись к списку рецептов.</p>
        <Link className="back-link" to="/">← Назад к списку</Link>
      </section>
    )
  }

  if (isLoading) return <Loader label="Загружаем рецепт..." />
  if (!recipe) return <p className="status-message">Рецепт не найден.</p>

  return (
    <article className="recipe-detail">
      <Link className="back-link" to="/">← Назад к списку</Link>
      <img className="detail-image" src={recipe.image} alt={recipe.name} />
      <div className="detail-content">
        <p className="eyebrow">{recipe.cuisine} · {recipe.difficulty}</p>
        <h1>{recipe.name}</h1>
        <div className="detail-stats">
          <span>★ {recipe.rating.toFixed(1)}</span>
          <span>⏱ {recipe.prepTimeMinutes + recipe.cookTimeMinutes} мин.</span>
          <span>🍽 {recipe.servings} порции</span>
          <span>{recipe.caloriesPerServing} ккал/порция</span>
        </div>
        <div className="detail-columns">
          <section>
            <h2>Ингредиенты</h2>
            <ul>{recipe.ingredients.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul>
          </section>
          <section>
            <h2>Приготовление</h2>
            <ol>{recipe.instructions.map((step, index) => <li key={`${step}-${index}`}>{step}</li>)}</ol>
          </section>
        </div>
      </div>
    </article>
  )
}