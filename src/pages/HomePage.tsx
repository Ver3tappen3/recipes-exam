import Loader from '../components/Loader'
import RecipeCard from '../components/RecipeCard'
import { useGetRecipesQuery } from '../api/recipesApi'

export default function HomePage() {
  const { data, isLoading, isError, error } = useGetRecipesQuery({ limit: 12, skip: 0 })

  if (isLoading) return <Loader />
  if (isError) {
    return <p className="error-message">Не удалось загрузить рецепты. Проверь подключение к интернету. {String(error)}</p>
  }

  return (
    <>
      <section className="hero">
        <p className="eyebrow">КОЛЛЕКЦИЯ РЕЦЕПТОВ</p>
        <h1>Что приготовим сегодня?</h1>
        <p>Находи новые блюда, изучай рецепты и собирай идеи для своего меню.</p>
      </section>
      <section>
        <div className="section-heading">
          <div>
            <p className="eyebrow">ПОПРОБУЙ ЧТО-НИБУДЬ НОВОЕ</p>
            <h2>Популярные рецепты</h2>
          </div>
          <span className="muted">{data?.total ?? 0} рецептов</span>
        </div>
        {data && data.recipes.length > 0 ? (
          <div className="recipe-grid">
            {data.recipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}
          </div>
        ) : (
          <p className="status-message">Рецепты не найдены.</p>
        )}
      </section>
    </>
  )
}